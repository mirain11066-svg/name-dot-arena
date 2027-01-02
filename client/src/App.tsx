import { Suspense, lazy, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent as ReactMouseEvent } from "react"; // nda-iframe-boot-v1
import { createPortal } from "react-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { SafeAreaTopScrim } from "@hatch/space-sdk/client";
import { actionFields } from "@hatch/space-sdk/fields" with { type: "macro" };
import type { Actions } from "../../server/src/actions";
import { api, type ApiResponse } from "./api";
import { ndaConfig } from "./nda-config";
import { FULL_CARD_ART, ITEM_ART, type Appearance } from "./sprite";
import {
cardNeedsArt,
ensureIllustration,
isHostedBuild,
loadAllStoredArt,
} from "./real-art";
import { clearChunkResume, peekChunkResume, reloadToLatest, setChunkIntent, viewModule, withChunkRecovery } from "./lazy-recover"; // nda-chunk-recover-v2 公開切替で消えた旧chunkの読み込み失敗を自動回復
const OtherView = lazy(() => viewModule("other", import("./other"), "OtherView")); // nda-iframe-boot-v3
const MissionsView = lazy(() => viewModule("missions", import("./missions"), "MissionsView"));
const FriendsView = lazy(() => viewModule("friends", import("./friends"), "FriendsView"));
const MyColleView = lazy(() => viewModule("mycolle", import("./mycolle"), "MyColleView")); // nda-iframe-boot-v1 後読み
const PaintView = lazy(() => viewModule("paint", import("./paint"), "PaintView")); // nda-paint-v1 後読み
const TradeView = lazy(() => viewModule("trade", import("./trade"), "TradeView")); // nda-trade-v1 後読み
import { getPaintArt, loadPaintCache } from "./paint-store"; // nda-paint-v1
import { grantRental200, isRentalCard, loadRentalCards, rentalGranted } from "./rental-cards"; // nda-rental-200-v1
import { OBTAIN_KIND_LABEL, unlockWithObtainPopup, type ObtainKind } from "./obtain-popup"; // nda-obtain-popup-v1
import mycolleEntryArt from "./assets/mycolle-bg-castle.webp"; // nda-mycolle-entry-topright-v1
import { InstallGuide, shouldShowInstallGuide } from "./install-guide";
import { getFpsMode, setFpsMode, shouldShowPerfGuide, markPerfGuideSeen, type FpsMode } from "./fps"; // nda-perf-guide-v1
import { getNetConsent, setNetConsent } from "./net-consent"; // nda-net-consent-v1
import { TitleLiveCanvas } from "./title-live"; // nda-title-live-v1 動くタイトル層
import { LANGUAGES, getLanguage, hasChosenLanguage, t, useLanguage, type LangCode } from "./i18n"; // nda-i18n-18-v1 nda-i18n-major-v2
import {
TutorialOverlay,
TutorialWelcome,
buildTutorialParty,
loadTutorialState,
tutorialSlotLock,
  tutorialStepId,
  tutorialResumeKind,
  isTutorialSummonStep,
  HOME_ARRIVAL_KEY,
  skipAllTutorial, // nda-aikotoba-subete-skip-v1
  recoverRurihimeTutorial, // nda-rurihime-recovery-v1
type TutorialKind,
} from "./tutorial";
import { isAllSkipWord, isDataEraseWord, performDataErase } from "./password-words"; // nda-aikotoba-subete-skip-v1
import { getOricaArtSetting, setOricaArtSetting, ORICA_ART_SETTING_EVENT, type OricaArtMode } from "./orica-art-setting"; // nda-orica-art-settings-v1 nda-orica-custom-after-v1
import takadaThemeUrl from "./assets/takada-theme.mp3";
import inmuKingUrl from "./assets/inmu-king.mp3"; // nda-yaju-inmu-v1
// nda-futonchan-theme-v1: 布団ちゃんが出たら流れるBGM（未來添付2026-12-27）
import futonThemeUrl from "./assets/futonchan-theme-20261227.mp3";
import churiaSprite from "./assets/slime-sprite.webp"; // nda-lr-first-churia-v1
import churiaFaceWorry from "./assets/story-face-churia-worry.webp"; // nda-world-unique-owner-v1
// The player's own MP3 for everywhere OUTSIDE a battle.
import menuBgmUrl from "./assets/menu-bgm.mp3";
// nda-home-bgm-random-v1: ランダムなホームBGM2つ目（未來添付2026-12-20）
import homeBgm2Url from "./assets/home-bgm-forget-me-not.mp3";
// nda-home-bgm-random-v2: ランダムなホームBGM3つ目（未來添付2026-12-20）
import homeBgm3Url from "./assets/home-bgm-spell-and-hearth.mp3";
// nda-home-bgm-random-v3: ランダムなホームBGM4つ目（Drive・未來指定2026-12-20）
import homeBgm4Url from "./assets/home-bgm-konbini-coffee.mp3";
// nda-home-bgm-random-v4: ランダムなホームBGM5つ目 Midnight BGM（Drive・未來指定2026-12-20、冒頭3分）
import homeBgm5Url from "./assets/home-bgm-midnight.mp3";
// nda-home-bgm-random-v5: ランダムなホームBGM6つ目 Firefly Stream（未來添付2026-12-20）
import homeBgm6Url from "./assets/home-bgm-firefly-stream.mp3";
// nda-home-bgm-random-v6: ランダムなホームBGM7つ目 ChillLofi（未來添付2026-12-20）
import homeBgm7Url from "./assets/home-bgm-chill-lofi.mp3";
// nda-kingdom-bgm-otomusu-v1 (2026-12-29 未來指定「城下町の早かご」):
// アリーナ王国の通常BGM（音楽：Otomusu https://otomusu.com/ 、
// 利用規約 https://otomusu.com/5-2/ 原文確認済み: 商用・ゲーム
// 利用・加工OK、クレジット任意、素材そのものの再配布は禁止）。
// 従来の曲も設定から最初から選択可能（いつでも変更可）。
import homeBgmKingdomUrl from "./assets/home-bgm-kingdom.mp3";
// nda-hiun-city-bgm-v1: SPカード「ヒウンシティ」入手で解放される
// ホームBGM「ヒウンシティ」（未來添付・音圧上げ＋音量控えめ版）
import hiunCityBgmUrl from "./assets/home-bgm-hiun-city.mp3";
// nda-hailink-bgm-bg-v1: SPカード「ハイリンク」入手で解放されるホームBGM「ハイリンク」（未來添付2027-01-01）
import hailinkBgmUrl from "./assets/home-bgm-hailink.mp3";
// nda-title-bgm-otomusu-v1 (2026-12-29 未來指定): タイトルBGM「冒険の書をひらく朝」
// （音楽：Otomusu https://otomusu.com/ 、規約原文で商用・ゲーム・加工OK、クレジット任意）
import titleBgmUrl from "./assets/title-bgm.mp3";
import { LoopPlayer, audioCtx, clearMusicDuck, duckMusicExcept, evictAudioBuffer, installAudioUnlock, loadAudioBuffer, playCoinFanfare, playCoinTick, playFileSe, seBus } from "./audio";
import navSummonIcon from "./assets/nav-carddas-gacha-v2-20261229.webp"; // nda-bottom-gacha-icon-v2 (2026-12-29 未來指示「下部UIのカードダスガチャアイコン再生成。失敗しない背景透過」): 背景透過済み新アイコンへ差し替え。新ファイル名でキャッシュ回避。並び・帯なし・選択中金・タップ音・サイズ・配置は不変
import castleTownBg from "./assets/castle-town-bg.webp";
import homeCastleTownBrightBg from "./assets/home-castle-town-bright-bg.webp"; // nda-home-bg-castle-town-bright-v1
import kingdomPlazaGachaBg from "./assets/kingdom-plaza-bg-v3.webp"; // nda-plaza-no-small-gacha-v1 王国広場（小さいガチャなし。ガチャ引く時にうっすら見える広場小ガチャ削除）
import hiunCityBgArt from "./assets/hiun-city-art-v1.webp"; // nda-hiun-city-bg-v1 SPカード「ヒウンシティ」入手で解放されるホーム背景
import moonlightHillBg from "./assets/home-bg-moonlight-hill-v1.webp"; // nda-home-bg-moonlight-hill-v1 宝箱から排出されるホーム背景「ムーンライトヒル」（未來生成・夜空と丘・縦1152x2048）
import hailinkBgArt from "./assets/hailink-art-v1.webp"; // nda-hailink-bgm-bg-v1 SPカード「ハイリンク」入手で解放されるホーム背景「ハイリンク」
import magicGacha2Tier from "./assets/magic-gacha-2tier.webp";
import gachaSkinYumehyou from "./assets/gacha-skin-yumehyou-v1.webp"; // nda-gacha-skin-yumehyou-v1 宝箱から排出されるガチャスキン「夢氷のガチャ」（排出口・チケット挿入口・ダイヤル位置は現行機と同一）
import gachaSkinOzora from "./assets/gacha-skin-ozora-v2.webp";
import gachaSkinYuumon from "./assets/gacha-skin-yuumon-v1.webp"; // nda-gacha-skin-yuumon-v1 宝箱から排出されるガチャスキン「幽紋のガチャ」（黒地に青い幽紋模様・外観変更・排出口/チケット挿入口/ダイヤル位置は現行機に合わせ・文字なし） // nda-gacha-skin-ozora-v2 外観も雲の大空に変更（夢氷のように中身だけでなく外枠・柱・パネル・台座まで変更。排出口・チケット挿入口・ダイヤル位置は現行機に合わせて整形済み・文字なし）
// nda-gacha-tap-instant-v1: 候補1「重いガチャ機」の0.1〜0.5秒切り抜きMP3
import gachaHeavyTapSe from "./assets/gacha-heavy-tap.mp3";
// nda-stock-ui-se-v1: 株UI（上部リソースバー）押下音、候補5「ポップ＋キラッ」
import stockUiSe from "./assets/stock-ui-pop.mp3";
// nda-card-get-chirp-v1: カード入手音、候補5・カード入手チャープ（未來選択2026-12-20、DSコインから置き換え）
import cardGetSe from "./assets/card-get-coin.mp3";
import dialCardDoorSe from "./assets/dial-card-door-se.mp3"; // nda-dial-card-door-v1 重い扉＋ワクワク（未來選択2026-12-20）
// nda-dial-ratchet-jijiji-v1: ダイヤルを動かした時の音、候補1「ラチェット ジジジジ」
import dialRatchetSe from "./assets/dial-ratchet-jijiji.mp3";
// nda-ui-tap-basic-20261227-v1: 基本タップ音、未來添付2026-12-27（2.mp3そのまま）
import uiTapSe from "./assets/ui-tap-basic-20261227.mp3";
import gachaDialArt from "./assets/gacha-dial.webp";
import gachaDialYumehyouArt from "./assets/gacha-dial-yumehyou-v1.webp"; // nda-gacha-skin-dial-v1 スキンに合わせてダイヤルも夢氷色に
import gachaDialOzoraArt from "./assets/gacha-dial-ozora-v1.webp"; // nda-gacha-skin-ozora-v1 スキンに合わせてダイヤルも大空色に
import gachaDialYuumonArt from "./assets/gacha-dial-yuumon-v1.webp"; // nda-gacha-skin-yuumon-v1 スキンに合わせてダイヤルも幽紋に
// nda-gacha-skin-dial-v1: 夢氷スキン選択中か（機体・回す時のダイヤル共通判定）
function gachaSkinYumehyouActive() { try { return localStorage.getItem("nda-gacha-skin-choice") === "yumehyou" && (localStorage.getItem("nda-gacha-skin-yumehyou-unlocked") === "1" || localStorage.getItem("nda-gacha-skin-all-unlocked") === "1"); } catch { return false; } }
// nda-gacha-skin-ozora-v1: 大空スキン選択中か（機体・回す時のダイヤル共通判定）
function gachaSkinOzoraActive() { try { return localStorage.getItem("nda-gacha-skin-choice") === "ozora" && (localStorage.getItem("nda-gacha-skin-ozora-unlocked") === "1" || localStorage.getItem("nda-gacha-skin-all-unlocked") === "1"); } catch { return false; } }
// nda-gacha-skin-yuumon-v1: 幽紋スキン選択中か
function gachaSkinYuumonActive() { try { return localStorage.getItem("nda-gacha-skin-choice") === "yuumon" && (localStorage.getItem("nda-gacha-skin-yuumon-unlocked") === "1" || localStorage.getItem("nda-gacha-skin-all-unlocked") === "1"); } catch { return false; } }
import navCardIcon from "./assets/nav-card-icon.webp";
import navBattleIcon from "./assets/nav-battle-icon.webp";
import uiBtnPlate from "./assets/ui-btn-plate.webp";
import uiPanelFrame from "./assets/ui-panel-frame.webp";
import uiRibbonPlate from "./assets/ui-ribbon-plate.webp";
import uiNavPlank from "./assets/ui-nav-plank.webp";
import uiHeadingPlate from "./assets/ui-heading-plate.webp";
import uiBattleCmdBtn from "./assets/ui-battle-cmd-btn.webp";
import uiBattleTopband from "./assets/ui-battle-topband.webp";
import uiPrebattlePanel from "./assets/ui-prebattle-panel.webp";
import uiPrebattleStart from "./assets/ui-prebattle-start.webp";
import uiPrebattleDeckrow from "./assets/ui-prebattle-deckrow.webp";
import uiPrebattleTab from "./assets/ui-prebattle-tab.webp";
import detailHeadingPlate from "./assets/detail-heading-plate.webp";
import detailPanelFrame from "./assets/detail-panel-frame.webp";
import titleKeyvisual from "./assets/title-keyvisual.webp";
import titleLogoV3 from "./assets/title-logo-v6.webp"; // nda-title-logo-v6 バナーのロゴを切り出して透過し差し替え（2026-12-30 未來指示、ファイル名変更でキャッシュ回避）
import titleBgV4Portrait from "./assets/title-bg-v4-portrait.webp"; // nda-title-v4 縦:空/雲/虹・遠景城下町(青寄り)・中景アリーナ城・前景石畳と金円ステージ・舞うカード
import titleBgV4Landscape from "./assets/title-bg-v4-landscape.webp"; // nda-title-v4 横:同構成のPC版
// nda-candidate-frame-v1: 召喚複数候補の生成枠（羊皮紙＋金）
import candidateFrameArt from "./assets/candidate-frame.webp";

// Generated dot-art UI kit (2026-12-17, restored after a
// parallel overwrite dropped the references; battle plates
// added for the イルルカ-style battle UI): hand-made plates
// exposed as CSS vars so theme.css skins UI parts with art.
if (typeof document !== "undefined") {
  const rootStyle = document.documentElement.style;
  rootStyle.setProperty("--gacha-dial-art", `url(${gachaDialArt})`);
  const dialPreload = new Image(); dialPreload.src = gachaDialArt;
  rootStyle.setProperty("--ui-btn-plate", `url(${uiBtnPlate})`);
  rootStyle.setProperty("--ui-panel-frame", `url(${uiPanelFrame})`);
  rootStyle.setProperty("--ui-ribbon-plate", `url(${uiRibbonPlate})`);
  rootStyle.setProperty("--ui-nav-plank", `url(${uiNavPlank})`);
  rootStyle.setProperty("--ui-heading-plate", `url(${uiHeadingPlate})`);
  rootStyle.setProperty("--ui-battle-cmd-btn", `url(${uiBattleCmdBtn})`);
  rootStyle.setProperty("--ui-battle-topband", `url(${uiBattleTopband})`);
  rootStyle.setProperty("--ui-prebattle-panel", `url(${uiPrebattlePanel})`);
  rootStyle.setProperty("--ui-prebattle-start", `url(${uiPrebattleStart})`);
  rootStyle.setProperty("--ui-prebattle-deckrow", `url(${uiPrebattleDeckrow})`);
  rootStyle.setProperty("--ui-prebattle-tab", `url(${uiPrebattleTab})`);
  rootStyle.setProperty("--ui-deckprep-panel", `url(${uiDeckprepPanel})`);
  rootStyle.setProperty("--ui-mode-back-plaque", `url(${uiModeBackPlaque})`);
  rootStyle.setProperty("--ui-mode-pill", `url(${uiModePill})`);
  rootStyle.setProperty("--ui-sortie-button", `url(${uiSortieButton})`);
  rootStyle.setProperty("--ui-deckprep-interior", `url(${uiDeckprepInterior})`);
  rootStyle.setProperty("--ui-sortie-button-opaque", `url(${uiSortieButtonOpaque})`);
  rootStyle.setProperty("--detail-heading-plate", `url(${detailHeadingPlate})`);
  rootStyle.setProperty("--detail-panel-frame", `url(${detailPanelFrame})`);
  rootStyle.setProperty("--title-keyvisual", `url(${titleKeyvisual})`);
  rootStyle.setProperty("--title-bg-v4-portrait", `url(${titleBgV4Portrait})`);
  rootStyle.setProperty("--title-bg-v4-landscape", `url(${titleBgV4Landscape})`);
}
// Rivals-style UI kit (2026-12-17): generated dot-art assets,
// no SVG drawing. Blank plates/ribbon/arch + icon set; text
// stays UI text overlaid on the generated art.
import rivalsArch from "./assets/rivals-arch.webp";
import rivalsOval from "./assets/rivals-oval.webp";
import rivalsRibbon from "./assets/rivals-ribbon.webp";
import rivalsTopplate from "./assets/rivals-topplate.webp";
import rivalsIconbtn from "./assets/rivals-iconbtn.webp";
import iconMail from "./assets/icon-mail.webp";
import iconGift from "./assets/icon-gift.webp";
import iconScroll from "./assets/icon-scroll.webp";
import iconFriend from "./assets/icon-friend.webp";
import iconGear from "./assets/icon-gear.webp";
import iconKourin from "./assets/icon-kourin.webp";
import iconStory from "./assets/icon-story.webp"; // nda-story-v1 黄緑の本
import iconShop from "./assets/icon-shop.webp";
import iconShare from "./assets/icon-share.webp";
import iconSword from "./assets/icon-sword.webp";
import iconKey from "./assets/icon-key.webp";
import iconCrown from "./assets/icon-crown.webp";
import gachaTicketArt from "./assets/ui-gacha-ticket.webp";
import premiumSleeveArt from "./assets/ui-premium-sleeve.webp";
import chikaraNoMiArt from "./assets/chikara-no-mi-art.webp"; // nda-power-fruit-v1
import resetNoMiArt from "./assets/reset-no-mi-art.webp"; // nda-reset-fruit-v1
import kachikochiMelonArt from "./assets/kachikochi-melon-art.webp"; // nda-def-fruit-v1
import speedGrapeArt from "./assets/speed-grape-art.webp"; // nda-spd-fruit-v1
import eireiShizukuArt from "./assets/eirei-shizuku-art.webp"; // nda-eirei-shizuku-v1 英霊のしずく
import rainbowCrystalArt from "./assets/rainbow-crystal-art.webp"; // nda-rainbow-crystal-v1 虹色の大結晶
import shopInteriorArt from "./assets/shop-interior-art.webp"; // nda-shop-shelf-v1 店内・棚
import shopClerkWelcome from "./assets/shop-clerk-welcome.webp"; // nda-shop-shelf-v1 店員
import shopClerkHappy from "./assets/shop-clerk-happy.webp";
import shopClerkSorry from "./assets/shop-clerk-sorry.webp";
import shopClerkPresent from "./assets/shop-clerk-present.webp";
import bagIconArt from "./assets/bag-icon-art.webp"; // nda-bag-v1 カバン
import { caveIconArt } from "./cave-icon"; // nda-solo-play-v1 極みの洞アイコン
import cardCountBadgeArt from "./assets/ui-card-count-badge.webp";
import cpCoinArt from "./assets/ui-cp-coin.webp";
import uiIconFrame from "./assets/ui-icon-frame.webp";
import uiLeagueFrame from "./assets/ui-league-frame.webp";
import uiModeButton from "./assets/ui-mode-button.webp";
import uiLabelMonster from "./assets/ui-label-monster.webp";
import uiLabelItem from "./assets/ui-label-item.webp";
import uiLabelQr from "./assets/ui-label-qr.webp";
import uiDeckprepPanel from "./assets/ui-deckprep-panel.webp";
import uiModeBackPlaque from "./assets/ui-mode-back-plaque.webp";
import uiModePill from "./assets/ui-mode-pill.webp";
import uiSortieButton from "./assets/ui-sortie-button.webp";
import uiDeckprepInterior from "./assets/ui-deckprep-interior.webp";
import uiSortieButtonOpaque from "./assets/ui-sortie-button-opaque.webp";
import { AcquisitionCelebration } from "./acquisition"; // nda-mission-card-get-v1
import { DopaBanner } from "./dopa-text"; // nda-dopa-text-v1 3D光沢金文字
import { CardTile, CardView, EffectSleeveIcon, EffectSleeveOverlay, EX_POSSIBLE_SPECIES, RarityBadge, RarityBadgeImg, SkillRubyName, StatusText, cardArtSrc, type EffectSleeveKind } from "./card"; // nda-effect-sleeve-v1 nda-ex-evolve-v1
import { preloadCardArts } from "./art-preload"; // nda-card-art-preload-v1
import { awardCardExp, expNeedForNext, getCardLevel, leveledHp, scaledStats, setCardLevelMax } from "./card-level"; // nda-card-level-unify-v1 // nda-card-level-v1 nda-rainbow-crystal-v1
import { AVATARS, avatarById, normalizeAvatarId } from "./avatars"; // nda-hero-ab-v5 表情差分なし・gif
const BattleView = lazy(() => viewModule("battle", import("./battle"), "BattleView")); // nda-iframe-boot-v1 後読み nda-chunk-recover-v2 バトル/降臨/極みの洞/チュートリアル戦共通
// nda-chunk-recover-v2: 先読みも回復経由にする。旧形は失敗を
// 握りつぶし、失敗した import が module map に残って同じタブでは
// 再試行できず、押した時に失敗画面になるだけだった。失敗した
// 時点で最新 build へ読み直せば、押す前に直る。省データ・
// 低速回線では先読みしない (押した時の読み込みに任せる)。
let battlePreloadStarted = false;
function preloadBattleChunk() {
  if (battlePreloadStarted || typeof window === "undefined") return;
  battlePreloadStarted = true;
  const conn = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (conn?.saveData || conn?.effectiveType === "2g" || conn?.effectiveType === "slow-2g") return;
  const run = () => { void withChunkRecovery("battle", import("./battle")).catch(() => {}); };
  const ric = (window as unknown as { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => void }).requestIdleCallback;
  if (ric) ric(run, { timeout: 4000 });
  else window.setTimeout(run, 1500);
}
import { MyProfileModal, TitleBadge } from "./player-level";
import { StoryView } from "./story"; // nda-story-v1
import { quoteCutinLine } from "./quote-cutin"; // nda-quote-cutin-v1
import { CLASS_NAMES, RARITY_COLOR, RARITY_LABEL, RARITY_STARS, ELEMENT_COLORS, ELEMENT_NAMES, TYPE_BEATS, TYPE_CHART_ORDER, decodeCardCode, encodeCardCode, hasFusionPreview, isHealSkill, isReviveSkill, healOrReviveKindForDesc, itemEffectFor, openViaApp, skillPowerLabel, skillRangeMarkForDesc, skillScopeMarkForDesc, thirdSkillOfSpecies, skillDescOrFallback, abilityDescOrFallback, defenseOf, typeWeakTo, typeNoEffect, omakaseDeck, type Card, type Fighter } from "./game";


// ジュエル gain演出 (player request 2026-12-16): whenever the ジュエル
// total rises — summon, battle, mail, passcode, campaign —
// the top-bar number gyu-gyu counts up with rising coin
// ticks, the coin spins and glows, and a +N floater pops.
// Spending counts down quietly without the fanfare.
// nda-stock-ui-se-v1: 株UI押下で候補5を即再生（先読み済み）
function playStockUiSe() { playFileSe(stockUiSe, 0.95); }
// nda-bottom-nav-tap-se-v2 (2026-12-29 未來指示「下部UIタップ音も
// 基本タップ音に」): 下部UIも基本タップ音（未來添付2.mp3）を
// 押した瞬間に即再生。全体タップ音側では.rivals-navを除外済み
// なので二重には鳴らない。
function playBottomNavTapSe() { playFileSe(uiTapSe, 0.9); }

// nda-ponun-fly-v1 (2026-12-29 未來指示「カードを手に入れて、
// もう一度引くとか別のタブ開いて閉じたら、そのカードとても
// 小さくなってカードタブにそのまま入ってぽにゅん」「チケット
// 手に入れたときは右上のところにぽにゅんと入る」)
function flyPonun(source: HTMLElement | null, target: HTMLElement | null) {
  if (!source || !target || typeof document === "undefined") return;
  const sr = source.getBoundingClientRect();
  const tr = target.getBoundingClientRect();
  if (!sr.width || !tr.width) return;
  const clone = source.cloneNode(true) as HTMLElement;
  clone.setAttribute("aria-hidden", "true");
  Object.assign(clone.style, {
    position: "fixed", left: `${sr.left}px`, top: `${sr.top}px`,
    width: `${sr.width}px`, height: `${sr.height}px`,
    margin: "0", zIndex: "400", pointerEvents: "none",
    transformOrigin: "center center",
  });
  document.body.appendChild(clone);
  const dx = tr.left + tr.width / 2 - (sr.left + sr.width / 2);
  const dy = tr.top + tr.height / 2 - (sr.top + sr.height / 2);
  const anim = clone.animate([
    { transform: "translate(0,0) scale(1)", opacity: 1 },
    { transform: `translate(${dx * 0.55}px, ${dy * 0.45 - 46}px) scale(0.42) rotate(-5deg)`, opacity: 1, offset: 0.55 },
    { transform: `translate(${dx}px, ${dy}px) scale(0.07) rotate(3deg)`, opacity: 0.95 },
  ], { duration: 640, easing: "cubic-bezier(.3,.7,.3,1)" });
  anim.onfinish = () => {
    clone.remove();
    target.classList.remove("nda-ponun");
    void target.offsetWidth;
    target.classList.add("nda-ponun");
    window.setTimeout(() => target.classList.remove("nda-ponun"), 560);
  };
}
function cardTabEl(): HTMLElement | null {
  return document.querySelector<HTMLElement>('.rivals-nav button[aria-label^="カード"]')
    ?? document.querySelector<HTMLElement>(".rivals-nav");
}
// nda-ui-tap-basic-20261227-v1: 基本タップ音（ボタン全般）は
// 未來添付2026-12-27のmp3だけ。旧版のブラウザ生成（WebAudio
// 合成）の決定音 playConfirmSe は削除済み
// （nda-old-ui-tap-synth-removed-v1）で、二重に鳴らない。
// 押した瞬間に即再生し、連打でも
// 前の音を止めて重ねない（playFileSe側）。専用音がある
// 下部ナビ・上部リソースバー・ガチャダイヤル／QR切替は
// 除外して二重に鳴らさない。キーボードのEnter／Space
// 決定（detail=0のclick）でも鳴らす。
function playUiTapSe() { playFileSe(uiTapSe, 0.9); }
function installUiTapSe(): () => void {
  document.documentElement.dataset.uiTapSe = "nda-ui-tap-basic-20261227-v1";
  void loadAudioBuffer(uiTapSe);
  const excluded = ".rivals-nav, .topbar, .gacha-dial-hotspot, .gacha-qr-switch, [data-no-ui-se]";
  const targetButton = (e: Event): HTMLElement | null => {
    const t = e.target as HTMLElement | null;
    if (!t || typeof t.closest !== "function") return null;
    if (t.closest(excluded)) return null;
    const btn = t.closest<HTMLElement>('button, [role="button"], a[href]');
    if (!btn) return null;
    if ((btn as HTMLButtonElement).disabled) return null;
    if (btn.getAttribute("aria-disabled") === "true") return null;
    return btn;
  };
  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (targetButton(e)) playUiTapSe();
  };
  const onClick = (e: MouseEvent) => {
    if (e.detail !== 0) return;
    if (targetButton(e)) playUiTapSe();
  };
  window.addEventListener("pointerdown", onPointerDown, true);
  window.addEventListener("click", onClick, true);
  return () => {
    window.removeEventListener("pointerdown", onPointerDown, true);
    window.removeEventListener("click", onClick, true);
  };
}
function CpCounter({ value, ready = true }: { value: number; ready?: boolean }) { // nda-cp-load-silent-v1
  useEffect(() => { void loadAudioBuffer(stockUiSe); }, []);
  const [shown, setShown] = useState(value);
  const [gain, setGain] = useState(0);
  const prev = useRef(value);
  const raf = useRef(0);
  const primed = useRef(false);
  useEffect(() => {
    // ロード時 (初期表示・再読み込み) は無音で現在値を出すだけ。
    // 実際に増えたときだけカウント音・ファンファーレを鳴らす。
    if (!ready || !primed.current) {
      if (ready) primed.current = true;
      prev.current = value;
      setShown(value);
      setGain(0);
      return;
    }
    const from = prev.current;
    prev.current = value;
    if (from === value) { setShown(value); return; }
    const diff = value - from;
    const dur = diff > 0 ? Math.min(1600, 450 + diff * 2.2) : 350;
    const start = performance.now();
    let lastTick = 0;
    cancelAnimationFrame(raf.current);
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      setShown(Math.round(from + diff * eased));
      if (diff > 0 && now - lastTick > 55 && t < 1) {
        lastTick = now;
        playCoinTick(t);
      }
      if (t < 1) raf.current = requestAnimationFrame(step);
      else if (diff > 0) playCoinFanfare();
    };
    raf.current = requestAnimationFrame(step);
    if (diff > 0) {
      setGain(diff);
      const id = window.setTimeout(() => setGain(0), dur + 900);
      return () => { cancelAnimationFrame(raf.current); window.clearTimeout(id); };
    }
    return () => cancelAnimationFrame(raf.current);
  }, [value]);
  return (
    <span className="relative flex min-w-0 items-center gap-1 sm:gap-1.5">
      <img src={cpCoinArt} alt="" aria-hidden="true" draggable={false} className={`topbar-coin-art ${gain > 0 ? "cp-coin-spin" : ""}`} />
      <span className={`nda-cp-num font-dot whitespace-nowrap text-[15px] leading-none text-[#aee9ff] sm:text-[17px] ${gain > 0 ? "cp-number-pop" : ""}`} style={{ textShadow: "0 2px 0 rgba(0,0,0,0.65)" }}>
        {shown.toLocaleString()}
      </span> {/* nda-jewel-v1 */}
      {gain > 0 && (
        <span key={gain + "-" + value} aria-hidden="true" className="cp-gain-floater font-dot">+{gain.toLocaleString()}</span>
      )}
      {gain > 0 && Array.from({ length: 8 }, (_, i) => (
        <span key={i} aria-hidden="true" className="cp-spark" style={{ ["--a" as string]: `${i * 45}deg`, animationDelay: `${i * 0.05}s` }} />
      ))}
    </span>
  );
}

// 高田健志's theme plays ONLY when he is actually summoned:
// the moment the ガチャする button is pressed with one of his
// names in the box (a real user gesture, so playback starts
// immediately), or when a code summon newly obtains his card.
// It must never start at any other time — an earlier build
// "primed" the element with a muted play/pause on unrelated
// taps and re-armed failed plays on the next tap anywhere,
// which made the theme burst out during battles and browsing
// even though 高田健志 had not been summoned. Both mechanisms
// are gone: nothing touches this audio except the two summon
// paths above.
// Mirrors TAKADA_NAMES in server/src/generate.ts.
const TAKADA_NAMES = [
  "高田健志",
  "高田",
  "太陽神",
  "神",
  "高田健志の伝説",
  "高田健志伝説",
  "高田村",
  "どんもー",
  "確かにカニカニ",
  "てぇつ学",
  "てーん",
  "ザナルカンドにて",
  "タコ田",
  "ぱちょん",
  "高田健志（配信者）",
  "Takada Kenshi",
  "TKD",
  "たかだけんし",
  "タカダケンシ",
  "たかだ",
  "タカダ",
  "たいようしん",
  "タイヨウシン",
];
// True while his theme is sounding: the menu BGM must yield
// (its retries were re-playing over / pausing the theme on
// phones, where only one stream is audible).
let takadaThemePlaying = false;
function isTakadaThemePlaying(): boolean {
  // Trust the flag alone: while the mp3 is still decoding
  // nothing reports as playing, and the menu BGM restarting
  // in that window silenced the theme before it could start
  // (player report 2026-12-12).
  return takadaThemePlaying;
}
// Played through the shared WebAudio path (audio.ts): the
// old <audio> element + OGG error-swap was silent in the
// browser (autoplay rules / MIME sniffing / iOS having no
// OGG decoder). Buffer playback starts reliably from the
// ガチャする press and from the reveal alike.
let takadaPlayer: LoopPlayer | null = null;
function playTakadaTheme() {
  try {
    if (yajuPlayer) yajuPlayer.pause();
    yajuThemePlaying = false;
    if (futonPlayer) futonPlayer.pause(); // nda-futonchan-theme-v1
    futonThemePlaying = false;
    clearMusicDuck();
    if (!takadaPlayer) {
      takadaPlayer = new LoopPlayer(takadaThemeUrl, 1, false);
      takadaPlayer.onEnded = () => {
        takadaThemePlaying = false;
        evictAudioBuffer(takadaThemeUrl);
        // Hand the speaker back to the menu BGM.
        window.dispatchEvent(new Event("nda-takada-ended"));
      };
    }
    takadaThemePlaying = true;
    // Tell the menu BGM to step aside right now.
    window.dispatchEvent(new Event("nda-takada-theme"));
    takadaPlayer.playFromStart();
  } catch {
    takadaThemePlaying = false;
  }
}
function isTakadaCard(card: { appearance: unknown }): boolean {
  return (card.appearance as Appearance | undefined)?.species === "takada";
}

// nda-yaju-inmu-v1: 野獣先輩をガチャで出したら「INMU KING」を
// 流し、称号「淫夢厨」とホームBGM「INMU KING」を入手する。
// 高田健志テーマと同じく、ガチャの押下（名前一致）と出現時の
// 2経路だけが音に触る。
const YAJU_NAMES = [
  "野獣先輩",
  "田所浩二",
  "インムキング",
  "やじゅうせんぱい",
  "たどころこうじ",
  "Yaju Senpai",
  "Tadokoro Koji",
];
let yajuThemePlaying = false;
function isYajuThemePlaying(): boolean {
  return yajuThemePlaying;
}
let yajuPlayer: LoopPlayer | null = null;
function playYajuTheme() {
  try {
    if (takadaPlayer) takadaPlayer.pause();
    takadaThemePlaying = false;
    if (futonPlayer) futonPlayer.pause(); // nda-futonchan-theme-v1
    futonThemePlaying = false;
    clearMusicDuck();
    if (!yajuPlayer) {
      yajuPlayer = new LoopPlayer(inmuKingUrl, 1, false);
      yajuPlayer.onEnded = () => {
        yajuThemePlaying = false;
        evictAudioBuffer(inmuKingUrl);
        window.dispatchEvent(new Event("nda-yaju-ended"));
      };
    }
    yajuThemePlaying = true;
    window.dispatchEvent(new Event("nda-yaju-theme"));
    yajuPlayer.playFromStart();
  } catch {
    yajuThemePlaying = false;
  }
}
function isYajuCard(card: { appearance: unknown }): boolean {
  return (card.appearance as Appearance | undefined)?.species === "yaju";
}

// nda-futonchan-theme-v1: 布団ちゃんが出たら添付BGMを流す。
// 高田健志／野獣先輩テーマと同じく、ガチャの押下（名前一致）と
// 出現時の2経路だけが音に触る。流れている間はホームBGMを
// 止め（下のメニューBGM側）、バトル等の他BGMはダッキングで
// 大きく下げて、このBGMがしっかり聞こえるようにする。
const FUTON_NAMES = [
  "布団ちゃん",
  "ふとんちゃん",
  "フトンチャン",
  "Futonchan",
  "Futon-chan",
];
let futonThemePlaying = false;
function isFutonThemePlaying(): boolean {
  return futonThemePlaying;
}
let futonPlayer: LoopPlayer | null = null;
function playFutonTheme() {
  try {
    if (takadaPlayer) takadaPlayer.pause();
    takadaThemePlaying = false;
    if (yajuPlayer) yajuPlayer.pause();
    yajuThemePlaying = false;
    if (!futonPlayer) {
      futonPlayer = new LoopPlayer(futonThemeUrl, 1, false);
      futonPlayer.onEnded = () => {
        futonThemePlaying = false;
        clearMusicDuck();
        evictAudioBuffer(futonThemeUrl);
        window.dispatchEvent(new Event("nda-futon-ended"));
      };
    }
    futonThemePlaying = true;
    // 他のBGMを下げて、このBGMをしっかり聞こえるようにする。
    duckMusicExcept(futonPlayer, 0.1);
    window.dispatchEvent(new Event("nda-futon-theme"));
    futonPlayer.playFromStart();
  } catch {
    futonThemePlaying = false;
    clearMusicDuck();
  }
}
function isFutonCard(card: { appearance: unknown }): boolean {
  const species = (card.appearance as Appearance | undefined)?.species;
  return species === "futon2026" || species === "futon";
}

// nda-saitama-cutin-v1 (2026-12-29 未來指示「サイタマにも
// ガチャカットインを。俺は趣味でヒーローをやっているものだ」):
// サイタマだけ、カード表示前に布団ちゃんと同要領の暗転+
// 金文字セリフカットインを挟む。セリフは未來指定の1行のみ、
// 音声mp3指定なし・新規音声なしで文字送りのみ。既存の入手SE・
// BGMダッキング等は不変。所持済み再入手でも出し、他カードでは
// 出さない。サイタマの仕様・絵 (UR・全部99・ふつうのパンチ
// 威力1000・帰宅ギミック・saitama-art-v2.webp) は一切不変。
function isSaitamaCard(card: { appearance: unknown }): boolean {
  return (card.appearance as Appearance | undefined)?.species === "saitama";
}
const SAITAMA_CUTIN_LINES: { text: string; startMs: number; endMs: number }[] = [
  { text: "俺は趣味でヒーローをやっているものだ", startMs: 0, endMs: 1800 },
];
const SAITAMA_CUTIN_TOTAL_MS = 2800;

// nda-gojo-cutin-v1 (2026-12-29 未來指示「五条悟にもガチャ
// カットイン。大丈夫、僕最強だから。」「2人とも。なしに」):
// 五条悟だけ、カード表示前にサイタマと同要領の暗転+金文字
// セリフカットインを挟む。音声なし・文字送りのみ。所持済み
// 再入手でも出し、他カードでは出さない。布団ちゃん・
// サイタマ・伏黒甚爾のカットインは不変。
function isGojoCard(card: { appearance: unknown }): boolean {
  return (card.appearance as Appearance | undefined)?.species === "jjkgojo";
}
const GOJO_CUTIN_LINES: { text: string; startMs: number; endMs: number }[] = [
  { text: "大丈夫、僕最強だから", startMs: 0, endMs: 1600 },
];
const GOJO_CUTIN_TOTAL_MS = 2600;

// nda-toji-cutin-v1 (2026-12-29 未來指示「伏黒甚爾にもガチャ
// カットイン。五条悟は俺が殺した」「2人とも。なしに」):
// 伏黒甚爾だけ、カード表示前に五条悟と同要領の暗転+金文字
// セリフカットインを挟む。文面は末尾の「。」なし。音声なし・
// 文字送りのみ。所持済み再入手でも出し、他カードでは出さない。
// 布団ちゃん・サイタマ・五条悟のカットインは不変。
function isTojiCard(card: { appearance: unknown }): boolean {
  return (card.appearance as Appearance | undefined)?.species === "jjktoji";
}
const TOJI_CUTIN_LINES: { text: string; startMs: number; endMs: number }[] = [
  { text: "五条悟は俺が殺した", startMs: 0, endMs: 1400 },
];
const TOJI_CUTIN_TOTAL_MS = 2400;

// nda-toji-cutin-v1: 1行を約1.4秒で1文字送りし、全文表示後
// 約1秒置いて (合計約2.4秒) カード表示へ進む。0.9秒以降の
// タップでスキップ可。
function TojiCutin({ onDone }: { onDone: () => void }) {
  return <GachaLineCutin lines={TOJI_CUTIN_LINES} totalMs={TOJI_CUTIN_TOTAL_MS} label="伏黒甚爾専用演出。タップでスキップ" onDone={onDone} />;
}

// nda-futon-cutin-v1 (2026-12-29 未來指示「布団ちゃん専用
// ガチャ演出。カードが出る前に画面が暗くなって、金文字で
// ソシャゲの激レアのセリフカットインのように。セリフと
// 同時に文字が流れるように。全て流れ終わったらカードが
// 出る感じに」+「セリフmp3参照」):
// 専用BGM (audio__vocals.mp3、45.5秒、加工なしでそのまま
// 継続再生) をカットイン開始と同時に頭から鳴らす。
// nda-futon-cutin-lines-v2 (2026-12-29 未來確定「？のところ
// は消してくれていい。そこ以外全部あってる。それで行こう」):
// 文面はmp3の文字起こし確定文5行 (？部分のみ削除済み) へ
// 差し替え。各行の開始/終了はmp3の無音区間実測 (行間:
// 4.69-5.09 / 17.44-17.70 / 29.17-29.42 / 35.22-35.82秒)
// に合わせ、声のフレーズ進行と同期して1文字ずつ流す。
// nda-futon-cutin-lines-v3 (2026-12-29 14:10 未來確定文へ
// 差し替え「これに」): 文面は未來原文どおり一字も変えず
// (「マリアランド」「大技林」等も原文のまま)、表示上の
// 5行分割のみ既存の声フレーズ区間に合わせた。5行を
// 連結すると未來確定文と完全一致する (句読点・空白含む)。
// 長文のため表示は現在の1行だけを大きく折り返して出し、
// 次の行が始まったら差し替える (スマホ縦の見切れ防止)。
// 全文流れ終わったら (約45.8秒) カード表示へ進む。
// 0.9秒以降のタップでスキップ可 (誤タップ即消え防止)。
const FUTON_CUTIN_LINES: { text: string; startMs: number; endMs: number }[] = [
  { text: "3歳にはテトリスを始めて、そして4歳にはドラゴンクエスト3。 ", startMs: 0, endMs: 4690 },
  { text: "そしてその翌年にはもうドラゴンクエスト3は諦め、他のゲーム、忍者じゃじゃ丸くん、スパルタンX、さまざまなファミコンのゲームを楽しんだ後、マリオにはまる。", startMs: 5090, endMs: 17440 },
  { text: "マリオ1、マリオ2、マリオ3、マリアランド、マリオランド、6つの金貨、そしてワリオランド、マリオのピクロス、マリオテニス、ドクターマリオ。", startMs: 17690, endMs: 29170 },
  { text: "そしてその翌年にマリオに飽き、聖剣伝説にはまり、聖剣伝説2をプレイする。", startMs: 29420, endMs: 35220 },
  { text: "初めて学校でレベル8マナの剣を手に入れ、初めのマンティスアントバグを大技林で見つけ、マナの剣を手に入れ、それを学校で披露して一躍有名となる。", startMs: 35820, endMs: 45300 },
];
const FUTON_CUTIN_TOTAL_MS = 45800;
// nda-saitama-cutin-v1: 布団ちゃん/サイタマ共通の暗転+金文字
// セリフカットイン本体 (見た目は既存 nda-futon-cutin CSS 共通)。
function GachaLineCutin({ lines, totalMs, label, onDone }: {
  lines: { text: string; startMs: number; endMs: number }[];
  totalMs: number;
  label: string;
  onDone: () => void;
}) {
  const [elapsed, setElapsed] = useState(0);
  // nda-cutin-skip-shield-v1 (2026-12-30 未來指摘「カットイン
  // スキップするとカードのタブに飛ばされる」): スキップの
  // タップで即unmount+下部ナビinert解除すると、同じタップの
  // click-through (iOSのゴーストクリック) が真下のカードタブ
  // ボタンへ貫通してタブ遷移していた。スキップ後も450ms
  // カットイン自体を盾として残し、その間のタップを吸収して
  // からカード表示へ進む。
  const [skipping, setSkipping] = useState(false);
  const doneRef = useRef(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;
  // nda-cutin-click-shield-v2 (2026-12-30 未來指摘「ガチャ
  // カットインでクリックまたはタップをするとカードタブに
  // 勝手に移動してガチャ結果が表示されない」): 450ms盾だけ
  // では、盾のフェード中に押してunmount後に離したタップや
  // iOSゴーストクリックが、inert解除後の下部ナビへ届いて
  // カードタブへ遷移し、入手画面が見えなくなっていた。
  // カットイン終了直後900msは下部ナビ／上部バーへの
  // click・pointerup・touchendをcapture段階で吸収する。
  // 入手画面自体のボタンは塞がない。
  function finishCutin() {
    const block = (e: Event) => {
      const t = e.target as HTMLElement | null;
      if (t && typeof t.closest === "function" && t.closest(".rivals-nav, .topbar")) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
      }
    };
    window.addEventListener("click", block, true);
    window.addEventListener("pointerup", block, true);
    window.addEventListener("touchend", block, true);
    window.setTimeout(() => {
      window.removeEventListener("click", block, true);
      window.removeEventListener("pointerup", block, true);
      window.removeEventListener("touchend", block, true);
    }, 900);
    onDoneRef.current();
  }
  useEffect(() => {
    const started = performance.now();
    const timer = window.setInterval(() => {
      const ms = performance.now() - started;
      setElapsed(ms);
      if (ms >= totalMs && !doneRef.current) {
        doneRef.current = true;
        window.clearInterval(timer);
        finishCutin();
      }
    }, 40);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [totalMs]);
  const skipTimerRef = useRef<number | null>(null);
  useEffect(() => () => {
    if (skipTimerRef.current !== null) window.clearTimeout(skipTimerRef.current);
  }, []);
  const skip = (e: { preventDefault: () => void; stopPropagation: () => void }) => {
    e.preventDefault();
    e.stopPropagation();
    if (elapsed < 900 || doneRef.current) return;
    doneRef.current = true;
    setSkipping(true);
    skipTimerRef.current = window.setTimeout(finishCutin, 450);
  };
  return createPortal(
    <button
      type="button"
      className={`nda-futon-cutin font-dot${skipping ? " nda-futon-cutin--skipping" : ""}`}
      aria-label={label}
      onPointerDown={skip}
      onPointerUp={(e) => { e.preventDefault(); e.stopPropagation(); }}
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); if (e.detail === 0) skip(e); }}
    >
      <span className="nda-futon-cutin-rays" aria-hidden="true" />
      <span className="nda-futon-cutin-band" aria-hidden="true" />
      <span className="nda-futon-cutin-sparks" aria-hidden="true">
        {Array.from({ length: 18 }, (_, i) => (
          <i key={i} style={{ ["--i" as string]: i } as CSSProperties} />
        ))}
      </span>
      <span className="nda-futon-cutin-lines" role="status" aria-live="polite">
        {lines.filter((line, li) => elapsed >= line.startMs && (li === lines.length - 1 || elapsed < lines[li + 1].startMs)).map((line) => {
          const chars = Array.from(line.text);
          const shown = elapsed <= line.startMs
            ? 0
            : Math.min(chars.length, Math.floor(((elapsed - line.startMs) / (line.endMs - line.startMs)) * chars.length) + 1);
          return (
            <span
              key={line.startMs}
              className="nda-futon-cutin-line"
              aria-hidden={shown === 0}
            >
              {chars.slice(0, shown).join("")}
              {shown > 0 && shown < chars.length && <i className="nda-futon-cutin-caret" aria-hidden="true" />}
            </span>
          );
        })}
      </span>
      {elapsed >= 900 && <span className="nda-futon-cutin-skip" aria-hidden="true">タップでスキップ</span>}
    </button>,
    document.body,
  );
}

function FutonCutin({ onDone }: { onDone: () => void }) {
  return <GachaLineCutin lines={FUTON_CUTIN_LINES} totalMs={FUTON_CUTIN_TOTAL_MS} label="布団ちゃん専用演出。タップでスキップ" onDone={onDone} />;
}
// nda-saitama-cutin-v1: 1行18文字を約1.8秒で1文字送りし、
// 全文表示後約1秒置いて (合計約2.8秒) カード表示へ進む。
// 布団ちゃんと同じく0.9秒以降のタップでスキップ可。
function SaitamaCutin({ onDone }: { onDone: () => void }) {
  return <GachaLineCutin lines={SAITAMA_CUTIN_LINES} totalMs={SAITAMA_CUTIN_TOTAL_MS} label="サイタマ専用演出。タップでスキップ" onDone={onDone} />;
}
// nda-gojo-cutin-v1: 1行11文字を約1.6秒で1文字送りし、
// 全文表示後約1秒置いて (合計約2.6秒) カード表示へ進む。
// サイタマと同じく0.9秒以降のタップでスキップ可。
function GojoCutin({ onDone }: { onDone: () => void }) {
  return <GachaLineCutin lines={GOJO_CUTIN_LINES} totalMs={GOJO_CUTIN_TOTAL_MS} label="五条悟専用演出。タップでスキップ" onDone={onDone} />;
}

// ---- Summon / acquisition SE (synthesised, rarity-scaled) ----
// No audio files: a shared WebAudio graph layers a rising
// charge sweep, a pentatonic chime arpeggio, sparkle noise
// and — for the grand rarities — a sub boom and a detuned
// choir pad. The rarer the card, the more notes, the wider
// the sparkle and the deeper the boom: ドパれる入手音.
// One shared AudioContext for SEs, BGM and the theme
// (audio.ts), unlocked by the first tap anywhere.
function ensureSeCtx(): AudioContext | null {
  return audioCtx();
}

function seMaster(ctx: AudioContext): GainNode {
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -18;
  comp.ratio.value = 6;
  const gain = ctx.createGain();
  gain.gain.value = 0.9;
  gain.connect(comp);
  comp.connect(seBus(ctx));
  return gain;
}

function seTone(
  ctx: AudioContext,
  out: GainNode,
  freq: number,
  at: number,
  dur: number,
  type: OscillatorType,
  peak: number,
  glideTo?: number,
) {
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, at);
  if (glideTo) osc.frequency.exponentialRampToValueAtTime(glideTo, at + dur);
  g.gain.setValueAtTime(0, at);
  g.gain.linearRampToValueAtTime(peak, at + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  osc.connect(g);
  g.connect(out);
  osc.start(at);
  osc.stop(at + dur + 0.05);
}

function seNoise(
  ctx: AudioContext,
  out: GainNode,
  at: number,
  dur: number,
  filterType: BiquadFilterType,
  from: number,
  to: number,
  peak: number,
) {
  const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const ch = buf.getChannelData(0);
  for (let i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const filter = ctx.createBiquadFilter();
  filter.type = filterType;
  filter.Q.value = 1.1;
  filter.frequency.setValueAtTime(from, at);
  filter.frequency.exponentialRampToValueAtTime(Math.max(40, to), at + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, at);
  g.gain.linearRampToValueAtTime(peak, at + dur * 0.25);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  src.connect(filter);
  filter.connect(g);
  g.connect(out);
  src.start(at);
}

// The charge: a whoosh and a rising shimmer while the circle
// gathers light (rarity still unknown, so it stays neutral).
function playSummonChargeSe() {
  const ctx = ensureSeCtx();
  if (!ctx) return;
  const out = seMaster(ctx);
  const t = ctx.currentTime + 0.01;
  seNoise(ctx, out, t, 1.05, "bandpass", 320, 3400, 0.16);
  seTone(ctx, out, 392, t, 1.0, "sine", 0.05, 1568);
  seTone(ctx, out, 587, t + 0.18, 0.85, "triangle", 0.035, 2349);
  for (let i = 0; i < 6; i++) {
    seTone(ctx, out, 2093 * Math.pow(1.122, i), t + 0.12 + i * 0.13, 0.32, "sine", 0.028);
  }
}

// nda-gacha-dopa-v2 (2026-12-31 未來「もっとドパ。単調ではない
// ように」): 裏返り前の溜め（上昇音）と裏返りの解放（重低音＋
// レアリティ比例の音階）を合成音で足す。variantで音程の出発点と
// 間隔が毎回変わる。尺は変えない。
function playEjectRiser(tier: number, variant: number) {
  const ctx = ensureSeCtx();
  if (!ctx) return;
  const out = seMaster(ctx);
  const t = ctx.currentTime + 0.01;
  const base = [330, 392, 440, 494][variant % 4];
  seNoise(ctx, out, t, 0.72, "bandpass", 380, 2800 + tier * 750, 0.05 + tier * 0.016);
  seTone(ctx, out, base, t, 0.72, "sine", 0.035 + tier * 0.008, base * (2.6 + tier * 0.35));
  const ticks = 3 + tier;
  for (let i = 0; i < ticks; i++) {
    const at = t + 0.08 + (i / ticks) * 0.52;
    seTone(ctx, out, base * 2 * Math.pow(1.122, i), at, 0.16, "triangle", 0.02 + tier * 0.005);
  }
}

function playEjectBoom(tier: number, variant: number) {
  const ctx = ensureSeCtx();
  if (!ctx) return;
  const out = seMaster(ctx);
  const t = ctx.currentTime + 0.01;
  // 解放の重低音: 高レアほど深く長く
  seTone(ctx, out, 150 + tier * 9, t, 0.42 + tier * 0.09, "sine", 0.1 + tier * 0.028, 36);
  seNoise(ctx, out, t, 0.34 + tier * 0.05, "lowpass", 2600 + tier * 500, 180, 0.05 + tier * 0.014);
  if (tier >= 3) seNoise(ctx, out, t, 0.55, "highpass", 5200, 9000, 0.028);
  // 音階の駆け上がり: 音数・出発点・間隔がレアリティとvariantで変わる
  const scale = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568];
  const notes = 2 + tier;
  const gap = 0.052 + variant * 0.009;
  for (let i = 0; i < notes; i++) {
    const idx = variant % 2 ? (variant + notes - 1 - i) : (variant + i); // nda-dopa-v3: 上り/下りが毎回変わる
    const freq = scale[((idx % scale.length) + scale.length) % scale.length] * (i >= 6 ? 1.5 : 1);
    seTone(ctx, out, freq, t + 0.03 + i * gap, 0.42, "triangle", 0.045 + tier * 0.006);
    if (tier >= 3) seTone(ctx, out, freq * 2, t + 0.03 + i * gap, 0.3, "sine", 0.02);
  }
  if (tier >= 5) {
    // LRだけ最後に高音のきらめきをもう一押し
    for (let i = 0; i < 5; i++) {
      seTone(ctx, out, 2093 * Math.pow(1.122, i + variant), t + 0.42 + i * 0.07, 0.36, "sine", 0.03);
    }
  }
}

// nda-rarity-up-v1 (2026-12-31 未來指示): レアリティアップの
// バキバキ割れる音。ガラスのひび（高域ノイズの短い連打）→
// 割れた瞬間の重低音＋音階（playEjectBoomを本当のtierで）。
function playRarityCrackSe(tier: number, variant: number) {
  const ctx = ensureSeCtx();
  if (!ctx) return;
  const out = seMaster(ctx);
  const t = ctx.currentTime + 0.01;
  for (let i = 0; i < 5; i++) {
    seNoise(ctx, out, t + i * 0.055, 0.07, "highpass", 4200 + i * 700, 9000, 0.05);
    seTone(ctx, out, 2600 + i * 420 + variant * 90, t + i * 0.055, 0.09, "square", 0.012);
  }
  seNoise(ctx, out, t + 0.3, 0.4, "highpass", 3000, 10000, 0.09);
  window.setTimeout(() => playEjectBoom(tier, variant), 300);
  if (tier >= 4) window.setTimeout(() => playCoinFanfare(), 480);
}

// The acquisition fanfare.
// nda-card-get-coin-v1: ユーザーが選んだDSコインジングル
// （候補3、2秒）をカード入手時のドパ演出音として鳴らす。
// 先読み済みバッファで入手演出と同時に即再生する。
// 既に持っているカードだけは今まで通り控えめな2音。
// nda-card-get-vibrate-v1 (player 2026-12-19): カード入手時に
// スマホだけ短く振動。PC (pointer: fine) では鳴らさない。
// iPhone Safari は navigator.vibrate 非対応の可能性があり、
// その場合は何も起きない (実機未確認)。
function vibrateCardGet(rarity: string, alreadyOwned: boolean) {
  try {
    if (typeof window === "undefined" || !("vibrate" in navigator)) return;
    if (!window.matchMedia?.("(pointer: coarse)").matches) return;
    const pattern = alreadyOwned
      ? [14, 40, 14]
      : rarity === "lr" || rarity === "legend"
        ? [22, 45, 22, 45, 70]
        : rarity === "ur" || rarity === "ssr" || rarity === "sr"
          ? [18, 40, 18, 40, 45]
          : [16, 40, 28];
    navigator.vibrate(pattern);
  } catch { /* no haptics */ }
}

function playAcquisitionSe(rarity: string, alreadyOwned = false) {
  void rarity;
  if (alreadyOwned) {
    const ctx = ensureSeCtx();
    if (!ctx) return;
    const out = seMaster(ctx);
    const t = ctx.currentTime + 0.01;
    seTone(ctx, out, 523, t, 0.35, "triangle", 0.09);
    seTone(ctx, out, 392, t + 0.16, 0.45, "triangle", 0.09);
    return;
  }
  playFileSe(cardGetSe, 0.95);
}

// Share a card (native sheet, clipboard fallback): the text
// carries its exchange code for コードガチャ.
async function shareCard(card: Card) {
  const code = encodeCardCode(card as unknown as Fighter);
  const lang = getLanguage(); // nda-i18n-major-v2
  const text = `【ネームドットアリーナ】${card.epithet} ${card.name}（HP${card.hp}）${t(lang, "gotCardShare")}\n${t(lang, "codeGachaGet")}：${code}`;
  if (navigator.share) {
    try {
      await navigator.share({ title: "ネームドットアリーナ", text });
      return;
    } catch {
      // sheet dismissed or unavailable: fall through to copy
    }
  }
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // clipboard unavailable; nothing more to try
  }
}

const FIELDS = actionFields<typeof Actions>();
type SummonResult = ApiResponse<typeof api, "generateCard">;
type ImportResult = ApiResponse<typeof api, "importCard">;

// The card-acquisition celebration shared by name summon and
// code summon: two counter-rotating rarity ray wheels, a
// pillar of light, shockwave rings, a radial burst of star
// sparks, swaying dot confetti, lingering twinkles and a
// NEW! stamp — grander for SP / LR / UR.
// AcquisitionCelebration は ./acquisition へ移設 (nda-mission-card-get-v1)


// nda-lr-one-slot-hp1300-v1: LR入手時セリフは廃止

// Code summon: scan another player's card QR (camera or image) or paste
// its code text to obtain that exact card. Cards already in the
// collection cannot be obtained again (the server answers alreadyOwned).
// Card detail panel for the summon result screen: opened from
// the カードの詳細 button sitting to the RIGHT of the プレビュー
// button, so a freshly summoned card's epithet, stats, ability
// and both skills can be read without leaving the reveal.
// Item cards show name and effect only, like everywhere else.
// A preview transform form merged over its base card, so the
// detail panel shows the メガ・変身・オルギア・合体・覚醒 form
// the card face is currently wearing.
function withForm(card: Card, form: Fighter | null): Card {
  return form && form.name !== card.name ? ({ ...card, ...form } as Card) : card;
}

// nda-no-reveal-strip-v1: ガチャ後のカード詳細羊皮紙帯は表示しない
function DetailHeading({ label }: { label: string }) {
  return (
    <div className="detail-heading" aria-hidden="true">
      <span className="detail-heading-plate">
        <i className="detail-heading-orn detail-heading-orn--l" />
        {label}
        <i className="detail-heading-orn detail-heading-orn--r" />
      </span>
    </div>
  );
}

// nda-tutorial-act-v1: 実操作をチュートリアルへ知らせる
function emitTut(type: string, extra: Record<string, unknown> = {}) {
  try { window.dispatchEvent(new CustomEvent("nda-tut", { detail: { type, ...extra } })); } catch { /* ignore */ }
}
function SummonCardDetail({ card, meta }: { card: Card; meta?: string }) {
  // nda-reflect-fix4-v1: 技の効き具合がすぐ見えるよう詳細はわざタブから開く
  const [tab, setTab] = useState<"status" | "skill">("skill");
  if (card.classId === "item") {
    return (
      <div className="detail-panel detail-panel--dqw text-left" aria-label={`${card.name}の詳細`}>
        <div className="dqw-nameplate"><p className="dqw-name"><SkillRubyName name={card.name} cardName /></p></div>
        <p className="dqw-band">効果</p>
        <p className="dqw-ability-name">{itemEffectFor(card.name, card.rarity).label}</p>
        <p className="dqw-desc"><StatusText text={itemEffectFor(card.name, card.rarity).desc} /></p>
      </div>
    );
  }
  const species = (card.appearance as Appearance).species;
  const skills = [
    { name: card.skill1Name, power: card.skill1Power, desc: card.skill1Desc, element: card.skill1Element },
    { name: card.skill2Name, power: card.skill2Power, desc: card.skill2Desc, element: card.skill2Element },
    ...(thirdSkillOfSpecies(species, card.name)
      ? [{ name: thirdSkillOfSpecies(species, card.name)!.name, power: thirdSkillOfSpecies(species, card.name)!.power, desc: thirdSkillOfSpecies(species, card.name)!.desc, element: thirdSkillOfSpecies(species, card.name)!.element }]
      : []),
  ] as const;
  const abilityName = card.abilityName ?? `${card.name.replace(/（[^）]*）/g, "")}の意地`;
  return (
    <div className="detail-panel detail-panel--dqw text-left" aria-label={`${card.name}の詳細`}>
      <div className="dqw-nameplate">
        <p className="dqw-name"><SkillRubyName name={card.name} cardName /></p>
        <span className="dqw-rarity" aria-hidden="true">
          <RarityBadgeImg rarity={card.rarity} size={78} />{/* nda-rarity-big-v1 */}
          <span className="detail-stars">{RARITY_STARS[card.rarity] ?? ""}</span>
        </span>
      </div>
      <p className="dqw-epithet-row">
        <span>二つ名</span>
        <strong><SkillRubyName name={card.epithet} /></strong>
      </p>
      <div className="dqw-chips">
        <span className="detail-chip" style={{ background: ELEMENT_COLORS[card.elementId] ?? "#8d99b8", color: card.elementId === "dark" ? "#ffffff" : "#0a0f24" }}>
          {ELEMENT_NAMES[card.elementId] ?? card.elementId}
        </span>
        {card.subElementId && ELEMENT_NAMES[card.subElementId] !== ELEMENT_NAMES[card.elementId] && (
          <span className="detail-chip" style={{ background: ELEMENT_COLORS[card.subElementId] ?? "#8d99b8", color: card.subElementId === "dark" ? "#ffffff" : "#0a0f24" }}>
            {ELEMENT_NAMES[card.subElementId] ?? card.subElementId}
          </span>
        )}
        {meta && <span className="dqw-meta">{meta}</span>}
      </div>
      <div className="dqw-tabs" role="tablist" aria-label="詳細の切り替え">
        <button type="button" role="tab" aria-selected={tab === "status"} className={tab === "status" ? "dqw-tab dqw-tab--on" : "dqw-tab"} onClick={() => setTab("status")}>
          ステータス
        </button>
        <button type="button" role="tab" aria-selected={tab === "skill"} className={tab === "skill" ? "dqw-tab dqw-tab--on" : "dqw-tab"} onClick={() => setTab("skill")}>
          わざ・アビリティ
        </button>
      </div>
      <div className="dqw-body">
        {tab === "status" ? (
          <>
            <p className="dqw-band">ステータス</p>
            {(() => { const li = getCardLevel(card.id); const need = expNeedForNext(li.lv); const st = scaledStats(card, li.lv); return (<>
            <p className="dqw-stat-row"><span>Lv</span><strong>{li.lv}{need == null ? "（MAX）" : `　EXP ${li.exp}/${need}（次まであと${need - li.exp}）`}</strong></p>
            <p className="dqw-stat-row"><span>HP</span><strong>{st.hp}</strong></p>
            <p className="dqw-stat-row"><span>こうげき</span><strong>{st.atk}</strong></p>
            <p className="dqw-stat-row"><span>ぼうぎょ</span><strong>{defenseOf({ ...card, cardLv: li.lv })}</strong></p>
            <p className="dqw-stat-row"><span>すばやさ</span><strong>{st.spd}</strong></p>
            </>); })()}
            <p className="dqw-band">アビリティ</p>
            <p className="dqw-ability-name"><span className="dqw-ability-mark" aria-hidden="true">★</span><SkillRubyName name={abilityName} /></p>
            <StatusText text={abilityDescOrFallback(card.abilityDesc)} className="dqw-desc block" />
          </>
        ) : (
          <>
            <p className="dqw-band">バトル中わざ</p>
            {skills.map((sk, i) =>
              sk.name ? (
                <div key={i} className="dqw-skill">
                  <p className="dqw-skill-name">
                    <span className="dqw-skill-icon" aria-hidden="true" style={{ background: ELEMENT_COLORS[sk.element ?? card.elementId] ?? "#e07b1f" }} />
                    <SkillRubyName name={sk.name} />
                    <span className="dqw-skill-power" style={{ color: isHealSkill(sk.name) || isReviveSkill(sk.name) ? "#a8e063" : undefined }}>
                      {sk.power > 0 ? skillPowerLabel(sk.name, sk.power, species) : "―"}
                    </span>
                    <span className="dqw-skill-meta">
                      {ELEMENT_NAMES[sk.element ?? card.elementId] ?? sk.element ?? card.elementId}／
                      {healOrReviveKindForDesc(sk.name, skillDescOrFallback(sk.desc, sk.name)) === "heal" ? `回復・${skillScopeMarkForDesc(sk.name, species, i + 1, skillDescOrFallback(sk.desc, sk.name), sk.power)}` : healOrReviveKindForDesc(sk.name, skillDescOrFallback(sk.desc, sk.name)) === "revive" ? `蘇生・${skillScopeMarkForDesc(sk.name, species, i + 1, skillDescOrFallback(sk.desc, sk.name), sk.power)}` : `${skillRangeMarkForDesc(sk.name, species, i + 1, sk.desc)}・${skillScopeMarkForDesc(sk.name, species, i + 1, sk.desc, sk.power)}`} {/* nda-scope-align-v1 nda-original-skill-fix-v1 nda-internal-text-strip-v1 */}
                    </span>
                  </p>
                  <StatusText text={skillDescOrFallback(sk.desc, sk.name)} className="dqw-desc block" />
                </div>
              ) : null,
            )}
            <p className="dqw-band">アビリティ</p>
            <p className="dqw-ability-name"><span className="dqw-ability-mark" aria-hidden="true">★</span><SkillRubyName name={abilityName} /></p>
            <StatusText text={abilityDescOrFallback(card.abilityDesc)} className="dqw-desc block" />
          </>
        )}
      </div>
    </div>
  );
}

function CodeSummonView({ onDeck }: { onDeck: () => void }) {
  const queryClient = useQueryClient();
  const [codeText, setCodeText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ImportResult | null>(null);
  const [formCard, setFormCard] = useState<Fighter | null>(null);
  const [preview, setPreview] = useState(false);
  const [, setShowDetail] = useState(false);
  const [scanning, setScanning] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const timerRef = useRef<number | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  // The card is output only after its real illustration has
  // been completely generated and loaded (ensureIllustration
  // in real-art.ts) — never art-less, never a stand-in. If
  // generation cannot complete, the card stays hidden and a
  // retry is offered instead.
  const [artWaiting, setArtWaiting] = useState(false);
  const [pendingImport, setPendingImport] = useState<ImportResult | null>(null);
  async function revealImported(data: ImportResult) {
    setArtWaiting(true);
    setError(null);
    try {
      const card = await ensureIllustration(data.card);
      if (!data.alreadyOwned && isTakadaCard(card)) playTakadaTheme();
      if (!data.alreadyOwned && isFutonCard(card) && !isFutonThemePlaying()) playFutonTheme(); // nda-futonchan-theme-v1
      playAcquisitionSe(card.rarity, data.alreadyOwned);
      vibrateCardGet(card.rarity, data.alreadyOwned);
      setPreview(false);
      setPendingImport(null);
      setResult({ ...data, card });
      void queryClient.invalidateQueries();
    } catch {
      setPendingImport(data);
      setError("イラスト生成が完了しなかった。カードはまだ出ていないよ。もう一度生成してね。");
    } finally {
      setArtWaiting(false);
    }
  }
  const imp = useMutation({
    mutationFn: async (fighter: Fighter) => await api.importCard({ card: fighter }),
    onSuccess: (data) => {
      void revealImported(data);
    },
    onError: (e) =>
      setError(
        e instanceof Error && (e.message.includes("チケット") || e.message.includes("エナジー"))
          ? e.message
          : "入手に失敗しました。もう一度試してください。",
      ),
  });

  function stopScan() {
    if (timerRef.current != null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setScanning(false);
  }

  useEffect(() => {
    return () => {
      if (timerRef.current != null) window.clearInterval(timerRef.current);
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  function submitCode(text: string) {
    const fighter = decodeCardCode(text);
    if (!fighter) {
      setError("コードが読み取れなかった");
      return;
    }
    setError(null);
    setResult(null);
    setCodeText(text.trim());
    imp.mutate(fighter);
  }

  async function startScan() {
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      });
      streamRef.current = stream;
      setScanning(true);
      requestAnimationFrame(() => {
        const video = videoRef.current;
        if (!video) return;
        video.srcObject = stream;
        void video.play().catch(() => {});
        timerRef.current = window.setInterval(async () => {
          const v = videoRef.current;
          if (!v || v.readyState < 2 || v.videoWidth === 0) return;
          const canvas = document.createElement("canvas");
          canvas.width = v.videoWidth;
          canvas.height = v.videoHeight;
          const g = canvas.getContext("2d");
          if (!g) return;
          g.drawImage(v, 0, 0);
          const img = g.getImageData(0, 0, canvas.width, canvas.height);
          const found = (await import("jsqr")).default(img.data, img.width, img.height);
          if (found && found.data) {
            const text = found.data;
            stopScan();
            submitCode(text);
          }
        }, 300);
      });
    } catch {
      setError("カメラを使えなかった。コードの貼り付けか画像で読み取ってください。");
    }
  }

  async function onImageFile(file: File) {
    setError(null);
    try {
      const bmp = await createImageBitmap(file);
      const canvas = document.createElement("canvas");
      canvas.width = bmp.width;
      canvas.height = bmp.height;
      const g = canvas.getContext("2d");
      if (!g) throw new Error("no canvas");
      g.drawImage(bmp, 0, 0);
      const img = g.getImageData(0, 0, canvas.width, canvas.height);
      const found = (await import("jsqr")).default(img.data, img.width, img.height);
      if (found && found.data) submitCode(found.data);
      else setError("画像からQRコードが見つからなかった");
    } catch {
      setError("画像を読み込めなかった");
    }
  }

  if (result) {
    return (
      <div
        className={`summon-reveal relative mx-auto mt-1 w-full summon-reveal--detail`}
        {...(preview
          ? { role: "button" as const, "aria-label": "プレビューを閉じる" }
          : {})}
        onClick={() => {
          // Same sheet in both modes and the card always sits at
          // its top, so toggling the preview never moves the
          // card. In preview a tap anywhere returns to the menu.
          if (preview) setPreview(false);
        }}
      >
        {!preview && (
          <AcquisitionCelebration card={result.card} alreadyOwned={result.alreadyOwned} />
        )}
        <div className="summon-reveal-row flex flex-col items-center gap-3 sm:flex-row sm:items-start sm:gap-2">
        <div className="summon-reveal-cardcol w-full max-w-[min(97vw,470px)] sm:min-w-0 sm:max-w-none sm:flex-1">
        {/* Preview shows the card alone: the bare card face
            (frame and illustration only), like the collection. */}
        <div className={preview ? undefined : "reveal-card-in relative"}>
          <CardView tight onFormChange={setFormCard} fighter={result.card} bare={preview} startFused={preview && hasFusionPreview(result.card)} wins={result.card.wins} losses={result.card.losses} />
        </div>
        </div>
        {(
          <aside className="summon-reveal-detail hidden w-full shrink-0 sm:block sm:w-[340px]">
            <SummonCardDetail card={withForm(result.card, formCard)} />
          </aside>
        )}
        </div>
        {!preview && (
        <>
        <p className="mt-2 text-center text-[14px] font-bold" style={{ color: result.alreadyOwned ? "#b3261e" : "#1e7d32" }}>
          {result.alreadyOwned ? "そのカードはもう持っているので入手できない" : `カードを入手した！ +${result.cpGained}ジュエル`}
        </p>
        <div className="summon-reveal-actions mx-auto mt-3 grid w-full max-w-md grid-cols-2 gap-2">
          <button type="button" onClick={onDeck} className="min-h-[50px] rounded-xl bg-[#f4532a] text-[16px] font-bold text-white">
            デッキ編成
          </button>
          <button type="button" onClick={() => void shareCard(result.card)} aria-label={`${result.card.name}をシェアする`} className="min-h-[50px] rounded-xl text-[16px] font-bold text-white" style={{ background: "linear-gradient(90deg,#f06292,#9a5cf0)" }}>
            {t(getLanguage(), "share")}
          </button>
          <button type="button" onClick={() => setPreview(true)} aria-label={`${result.card.name}のプレビューを見る`} className="min-h-[50px] rounded-xl text-[16px] font-bold text-white" style={{ background: "linear-gradient(180deg,#7b2fbf,#4a1d7a)" }}>
            プレビュー
          </button>
          <button
            type="button"
            onClick={() => {
              setPreview(false);
              setShowDetail(false);
              setResult(null);
              setCodeText("");
            }}
            className="min-h-[50px] rounded-xl text-[16px] font-bold" style={{ background: "linear-gradient(180deg,#fffaf0,#f3e5bd)", color: "#5a3d05", border: "2px solid #b98d2f", boxShadow: "0 3px 0 rgba(110,79,8,.8), inset 0 1px 0 #fff" }}
          >
            もう一度読み取る
          </button>
        </div>
        </>
        )}
      </div>
    );
  }

  return (
    <div className="summon-code-form mx-auto mt-1 w-full max-w-sm md:max-w-[600px]">
      {scanning ? (
        <div>
          <video
            ref={videoRef}
            className="max-h-[calc(var(--app-h,_100dvh)_*_0.26)] w-full rounded-xl object-cover"
            style={{ border: "3px solid #b98d2f", background: "#000", boxShadow: "0 4px 0 rgba(110,79,8,.55)" }}
            playsInline
            muted
            aria-label="QRコード読み取りカメラ"
          />
          <button
            type="button"
            onClick={stopScan}
            className="dot-chip-btn mt-1.5 min-h-[42px] w-full rounded-xl text-[#5a3d05]" style={{ background: "linear-gradient(180deg,#fffaf0,#f3e5bd)", color: "#5a3d05", border: "2px solid #b98d2f", boxShadow: "0 3px 0 rgba(110,79,8,.8), inset 0 1px 0 #fff" }}
          >
            読み取りをやめる
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => void startScan()}
          className="dot-summon-btn dot-summon-btn--compact"
        >
          <span aria-hidden="true" className="dot-summon-spark" />
          <span>カメラでQRコードを読み取る</span>
          <span aria-hidden="true" className="dot-summon-spark dot-summon-spark--gold" />
        </button>
      )}
      <button
        type="button"
        onClick={() => fileRef.current?.click()}
        className="dot-chip-btn mt-1.5 min-h-[40px] w-full rounded-xl text-[#5a3d05]" style={{ background: "linear-gradient(180deg,#fffaf0,#f3e5bd)", color: "#5a3d05", border: "2px solid #b98d2f", boxShadow: "0 3px 0 rgba(110,79,8,.8), inset 0 1px 0 #fff" }}
      >
        画像から読み取る
      </button>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        aria-label="QRコードの画像を選ぶ"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) void onImageFile(f);
          e.target.value = "";
        }}
      />
      <label htmlFor="summon-code" className="mt-2 block font-dot text-[14px] font-bold tracking-[0.25em] text-[#7c1d10]">
        コード
      </label>
      <textarea
        id="summon-code"
        value={codeText}
        onChange={(e) => setCodeText(e.target.value)}
        rows={2}
        placeholder="NC1.から始まるコードを貼り付け"
        className="mt-1 w-full rounded-xl bg-[#fffaf0] px-4 py-3 text-[13px] font-bold text-[#4a3200] placeholder:text-[#a98a4a]"
        style={{ border: "2px solid #b98d2f", boxShadow: "inset 0 2px 0 rgba(110,79,8,.25), 0 3px 0 rgba(110,79,8,.45)" }}
      />
      {error && <p className="mt-1 text-[12px] font-bold text-[#c62828]">{error}</p>}
      {pendingImport && !artWaiting && (
        <button
          type="button"
          onClick={() => void revealImported(pendingImport)}
          className="dot-chip-btn mt-1.5 min-h-[42px] w-full rounded-xl text-[#5a3d05]" style={{ background: "linear-gradient(180deg,#fffaf0,#f3e5bd)", color: "#5a3d05", border: "2px solid #b98d2f", boxShadow: "0 3px 0 rgba(110,79,8,.8), inset 0 1px 0 #fff" }}
        >
          イラストをもう一度生成する
        </button>
      )}
      <button
        type="button"
        onClick={() => submitCode(codeText)}
        disabled={imp.isPending || artWaiting || !codeText.trim()}
        className="dot-summon-btn dot-summon-btn--code dot-summon-btn--compact mt-2"
      >
        <span aria-hidden="true" className="dot-summon-spark" />
        <span>{artWaiting ? "イラスト生成中…" : imp.isPending ? "入手中…" : "コードでガチャする"}</span>
        <span aria-hidden="true" className="dot-summon-spark dot-summon-spark--gold" />
      </button>
    </div>
  );
}

type Tab = "summon" | "story" | "cards" | "collection" | "deck" | "battle" | "shop" | "utility" | "mission" | "friend"; // nda-story-v1

// Type effectiveness chart (renewed 2026-12-12): one row
// per element — its glowing chip, the elements it beats
// (▲ ×1.25), the ones it is weak to (▼ ×0.8) and the ones
// it cannot hurt at all (✕ 効かない ×0, nda-faker-type-v1)
// — derived from TYPE_BEATS / typeWeakTo / typeNoEffect in
// game.ts, the same tables
// battles fight by. Tapping a row spotlights that element
// (others dim) so a single matchup reads at a glance.
function TypeChart({ onClose }: { onClose: () => void }) {
  const [spot, setSpot] = useState<string | null>(null);
  const label = (id: string) =>
    ELEMENT_NAMES[id] ?? id;
  const chip = (id: string, big = false) => (
    <span
      key={id}
      className="font-dot shrink-0 rounded-full text-center"
      style={{
        background: `linear-gradient(180deg, ${ELEMENT_COLORS[id] ?? "#8d99b8"} 0%, ${ELEMENT_COLORS[id] ?? "#8d99b8"}cc 100%)`,
        color: id === "dark" ? "#ffffff" : "#0a0f24", textShadow: id === "dark" ? "0 0 3px #fff, 1px 0 0 #fff, -1px 0 0 #fff, 0 1px 0 #fff, 0 -1px 0 #fff" : undefined, boxShadow: id === "dark" ? "inset 0 0 0 1.5px rgba(255,255,255,0.9)" : undefined, // nda-darkness-readable-v1
        fontSize: big ? 10.5 : 9,
        fontWeight: 800,
        lineHeight: big ? "17px" : "14px",
        padding: big ? "0 6px" : "0 4px",
        minWidth: big ? 54 : undefined,
        whiteSpace: "nowrap",
        boxShadow: big
          ? `0 0 12px ${ELEMENT_COLORS[id] ?? "#8d99b8"}88, inset 0 1px 0 rgba(255,255,255,0.55)`
          : "0 1px 3px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.45)",
      }}
    >
      {label(id)}
    </span>
  );
  return (
    <div
      className="type-chart-panel max-h-[calc(var(--app-h,_100dvh)-20px)] overflow-y-auto rounded-2xl px-3 py-2.5"
      style={{
        background:
          "radial-gradient(rgba(138,106,36,0.10) 1px, transparent 1.4px) 0 0 / 9px 9px, linear-gradient(180deg, #fffaf0 0%, #f7ead0 58%, #ecd9a8 100%)",
        border: "3px solid #a87b14",
        boxShadow: "0 24px 70px rgba(74,48,8,0.55), 0 6px 0 #6e4f08, inset 0 2px 0 #fff",
        width: "min(97vw, 1040px)",
      }}
      aria-label="タイプ相性表"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-dot text-[15px] text-[#5a3d05]" style={{ textShadow: "0 1.5px 0 #fff" }}>
          属性相性表
        </p>
        <div className="flex flex-wrap justify-end gap-1.5 text-[10px] font-bold">
          <span className="rounded-full px-2 py-0.5" style={{ background: "linear-gradient(180deg,#eaffea,#c9f2c9)", color: "#1e6b2a", border: "1.5px solid #3f9e4d", boxShadow: "inset 0 1px 0 #fff" }}>
            ▲ 有利 ×1.25
          </span>
          <span className="rounded-full px-2 py-0.5" style={{ background: "linear-gradient(180deg,#fff0e8,#ffd9c9)", color: "#a8321a", border: "1.5px solid #d63c2a", boxShadow: "inset 0 1px 0 #fff" }}>
            ▼ 不利 ×0.8
          </span>
          <span className="rounded-full px-2 py-0.5" style={{ background: "linear-gradient(180deg,#f0eaff,#d9ccf5)", color: "#4c2a85", border: "1.5px solid #7c5cbf", boxShadow: "inset 0 1px 0 #fff" }}>
            ✕ 効かない ×0
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="属性相性表を閉じる"
            className="font-dot shrink-0 rounded-full px-3 py-0.5 text-[11px] text-[#5a3d05]"
            style={{ background: "linear-gradient(180deg,#fffaf0,#f7ead0 58%,#ecd9a8)", border: "2px solid #a87b14", boxShadow: "0 2.5px 0 #6e4f08, inset 0 1.5px 0 #fff", textShadow: "0 1px 0 #fff" }}
          >
            ✕ 閉じる
          </button>
        </div>
      </div>
      <div className="type-chart-scroll mt-1.5 grid grid-cols-1 gap-1 sm:grid-cols-2 xl:grid-cols-3">
        {TYPE_CHART_ORDER.map((id) => {
          const strong = TYPE_BEATS[id] ?? [];
          const weak = typeWeakTo(id);
          const noEffect = typeNoEffect(id);
          const dim = spot != null && spot !== id;
          const color = ELEMENT_COLORS[id] ?? "#8d99b8";
          return (
            <button
              key={id}
              type="button"
              aria-label={`${label(id)}の相性`}
              aria-pressed={spot === id}
              onClick={() => setSpot(spot === id ? null : id)}
              className="flex w-full flex-wrap items-center gap-x-1 gap-y-0.5 rounded-lg px-1.5 py-0.5 text-left transition-all duration-200"
              style={{
                background: `linear-gradient(90deg, ${color}${spot === id ? "59" : "33"} 0%, rgba(255,250,240,0.72) 70%)`,
                border: `1.5px solid ${spot === id ? color : "rgba(168,123,20,0.5)"}`,
                boxShadow: spot === id ? `0 0 14px ${color}88, inset 0 1px 0 #fff` : "inset 0 1px 0 rgba(255,255,255,0.8)",
                opacity: dim ? 0.32 : 1,
                transform: spot === id ? "scale(1.015)" : "scale(1)",
              }}
            >
              {chip(id, true)}
              <span className="text-[11px] font-black" style={{ color: "#1e8a3a", textShadow: "0 1px 0 #fff" }}>▲</span>
              {strong.length ? strong.map((s) => chip(s)) : (
                <span className="text-[10px] font-bold text-[#9a7b3a]">―</span>
              )}
              <span className="text-[11px] font-black" style={{ color: "#c93a1e", textShadow: "0 1px 0 #fff" }}>▼</span>
              {weak.length ? weak.map((s) => chip(s)) : (
                <span className="text-[10px] font-bold text-[#9a7b3a]">―</span>
              )}
              {noEffect.length ? (
                <>
                  <span className="text-[11px] font-black" style={{ color: "#6d4bb0", textShadow: "0 1px 0 #fff" }}>✕</span>
                  {noEffect.map((s) => chip(s))}
                </>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ガチャエナジー (player request 2026-12-15): a new card
// costs 1 energy, max 50, +1 every 10 minutes. The bar
// shows the count, a segmented gauge and the countdown to
// the next point; the profile query refetches so the count
// ticks up on its own while the screen sits open.
function useSummonEnergy() {
  const q = useQuery({
    queryKey: ["profile"],
    queryFn: () => api.getProfile({}),
    refetchInterval: 20000,
  });
  const energy = q.data?.summonEnergy ?? 100;
  const max = q.data?.summonEnergyMax ?? 100;
  const nextAt = q.data?.summonEnergyNextAt ?? null;
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    if (nextAt == null) return;
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, [nextAt]);
  const remainMs = nextAt == null ? null : Math.max(0, nextAt - now);
  return { energy, max, nextAt, remainMs, loaded: q.data != null };
}

function SummonView({
  onDeck,
  onBattle,
  onSettings,
  cards,
  cardsReady,
  topIcons,
}: {
  onDeck: () => void;
  onBattle: () => void;
  onSettings: () => void; // nda-orica-art-settings-v1 初期案内から設定へ
  cards: Card[];
  cardsReady: boolean; // nda-first-gender-ready-v1
  // nda-gacha-top-icons-v1: バトル画面と同じ上部アイコン列
  topIcons?: { label: string; badge: number; art: string; go: () => void }[];
}) {
  const queryClient = useQueryClient();
  const [mode, setMode] = useState<"name" | "code">("name");
  const [name, setName] = useState("");
  const [nameError, setNameError] = useState<string | null>(null);
  const [phase, setPhase] = useState<"idle" | "charge" | "materialize" | "cutin" | "revealed">("idle"); // nda-futon-cutin-v1
  // nda-gacha-ticket-hide-during-cinema-v1 (2026-12-18):
  // ガチャ演出中は下部のチケットを完全に消す。ダイヤルを
  // 回し切ってから候補確認・生成・排出が終わるまで、名前
  // 入力チケット自体を描画しない（候補確認の非同期待ちで
  // 一瞬戻ってくるのも防ぐ）。
  const [gachaBusy, setGachaBusy] = useState(false);
  const [summoned, setSummoned] = useState<SummonResult | null>(null);
  const [formCard, setFormCard] = useState<Fighter | null>(null);
  const [preview, setPreview] = useState(false);
  const [, setShowDetail] = useState(false);
  const [summonKind, setSummonKind] = useState<"monster" | "item">("monster");
  // nda-orica-contest-v1: オリカコンテスト土台（ガチャ画面右のドット矢印→滑らかにタブが変わり大きいUI、タップで自分のカードを提出）
  const [contestOpen, setContestOpen] = useState(false);
  const [contestPicking, setContestPicking] = useState(false);
  const [contestEntry, setContestEntry] = useState<{ id: number; name: string; rarity: string; at: number } | null>(() => {
    try { const raw = localStorage.getItem("nda-orica-contest-entry-v1"); return raw ? JSON.parse(raw) : null; } catch { return null; }
  });
  const [contestMsg, setContestMsg] = useState<string | null>(null);
  // nda-orica-original-only-v1: オリカコンテストは固定カード
  // （appearance.speciesあり）を選べない。オリジナルだけ提出可。
  // nda-orica-list-v1: 固定名のオリジナル（originalForced）や
  // 覚醒したオリカは species が付いていても一覧に出す。固定は除外。
  const isContestEligible = (c: Card) => {
    if (c.classId === "item") return false;
    const app = c.appearance as (Appearance & { originalForced?: boolean }) | undefined;
    return !app?.species || !!app.originalForced || app.species === "generic-awakened";
  };
  const contestCards = cards.filter(isContestEligible);
  const contestCardRaw = contestEntry ? cards.find((c) => c.id === contestEntry.id) ?? null : null;
  const contestCard = contestCardRaw && isContestEligible(contestCardRaw) ? contestCardRaw : null;
  useEffect(() => {
    // 既に固定カードを提出していた分は取り消す。
    if (contestEntry && contestCardRaw && !isContestEligible(contestCardRaw)) {
      try { localStorage.removeItem("nda-orica-contest-entry-v1"); } catch { /* noop */ }
      setContestEntry(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [contestEntry, contestCardRaw]);
  function submitContestCard(card: Card) {
    if (!isContestEligible(card)) { setContestMsg("固定カードは提出できない"); return; }
    const entry = { id: card.id, name: card.name, rarity: card.rarity, at: Date.now() };
    try { localStorage.setItem("nda-orica-contest-entry-v1", JSON.stringify(entry)); } catch { /* 保存できなくても画面上は提出扱い */ }
    setContestEntry(entry);
    setContestPicking(false);
    setContestMsg(`「${card.name}」を提出した！`);
  }
  function withdrawContestCard() {
    try { localStorage.removeItem("nda-orica-contest-entry-v1"); } catch { /* noop */ }
    setContestEntry(null);
    setContestMsg("提出を取り消した");
  }
  // nda-10ren-name-suggest-v1 (2027-01-02 未來指示): 感想「10連とか
  // があると捗りそう。カード名の自動生成提案があっても良い」を受け、
  // 今日のおすすめ名前3つ（タップでチケットへ）と、おすすめ名前
  // 10個の10連ガチャ（1枚ずつ排出・最後に一覧）を追加。各UIは
  // ゲーム風ドット。10連はオリジナル生成・イラストはオート固定で、
  // 固定カード候補／カスタム指示は単発ガチャ側のまま変えない。
  const [tenOpen, setTenOpen] = useState(false);
  const [tenNames, setTenNames] = useState<string[]>([]);
  const [tenResults, setTenResults] = useState<{ name: string; card?: Card; alreadyOwned?: boolean; error?: string }[]>([]);
  const [tenRunning, setTenRunning] = useState(false);
  const tenStopRef = useRef(false);
  const suggestPartsA = ["星屑","月影","氷結","炎獄","雷鳴","深海","天空","森羅","幻影","黄金","白銀","紅蓮","蒼天","黒曜","桜吹雪","流星","彗星","霧幻","砂塵","極光"];
  const suggestPartsB = ["ドラゴン","騎士","魔女","ゴーレム","フェニックス","狼","猫又","人形","海賊","賢者","天使","悪魔","妖精","巨人","忍者","姫","王","獣","精霊","旅人"];
  const suggestPartsC = ["","・改","二世","ゼロ","X","マックス","ジュニア","プライム","・真","Ω"];
  function makeSuggestNames(count: number, seedBase: number): string[] {
    const owned = new Set(cards.map((c) => c.name));
    const out: string[] = [];
    let seed = seedBase >>> 0;
    const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    let guard = 0;
    while (out.length < count && guard++ < 500) {
      const n = suggestPartsA[Math.floor(rnd() * suggestPartsA.length)] + suggestPartsB[Math.floor(rnd() * suggestPartsB.length)] + suggestPartsC[Math.floor(rnd() * suggestPartsC.length)];
      if (!owned.has(n) && !out.includes(n)) out.push(n);
    }
    return out;
  }
  const todaySuggest = makeSuggestNames(3, Number(new Date().toISOString().slice(0, 10).replace(/-/g, "")) || 1);
  function openTen() {
    setTenNames(makeSuggestNames(10, Math.floor(Math.random() * 1_000_000_000) + 1));
    setTenResults([]);
    setTenOpen(true);
  }
  async function runTen() {
    if (tenRunning || tenNames.length === 0) return;
    if (energyLoaded && summonEnergy < 10 && !isTutorialSummonStep()) {
      setTenResults([{ name: "", error: `チケットが足りないよ（10連は10枚、今${summonEnergy}枚）` }]);
      return;
    }
    tenStopRef.current = false;
    setTenRunning(true);
    setTenResults([]);
    playSummonChargeSe();
    for (const n of tenNames) {
      if (tenStopRef.current) break;
      try {
        const data = await api.generateCard({ name: n, mode: "monster", forceOriginal: true });
        const card = await ensureIllustration(data.card);
        setTenResults((r) => [...r, { name: n, card, alreadyOwned: data.alreadyOwned }]);
        playAcquisitionSe(card.rarity, data.alreadyOwned);
        vibrateCardGet(card.rarity, data.alreadyOwned);
      } catch (e) {
        setTenResults((r) => [...r, { name: n, error: e instanceof Error ? e.message : "生成に失敗したよ" }]);
      }
      void queryClient.invalidateQueries();
    }
    setTenRunning(false);
    void queryClient.invalidateQueries();
  }
  const [summonChoices, setSummonChoices] = useState<{
    name: string;
    candidates: { name: string; work: string; ownedByOther?: boolean }[];
    originalOwnedByOther?: boolean;
  } | null>(null);
  // nda-world-unique-owner-v1: 他プレイヤー所持候補をタップした時の
  // チュリア表示。
  const [churiaOwnedMsg, setChuriaOwnedMsg] = useState(false);
  // Platinum ticket handwriting summon (2026-12-17): write the
  // name on the ticket by finger/mouse, OCR reads it, then drag
  // & drop the ticket onto the upper (monster) or lower (item)
  // tier of the gacha machine to pull.
  // The ticket has no home position (2026-12-17): it can be
  // dragged anywhere on the gacha screen and stays exactly
  // where it is dropped; only dropping it on a tier inserts it.
  const [ticketPos, setTicketPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  // nda-surume-usability-v1: 名前確定（右下ボタン/Enter）。
  // 確定後はボタンが投入ボタンに変わる。
  const [nameConfirmed, setNameConfirmed] = useState(false);
  // nda-aikotoba-monster-v1: モンスター名前入力の「データしょうきょ」
  // 完全消去確認と実行中フラグ。
  const [confirmErase, setConfirmErase] = useState(false);
  const [erasing, setErasing] = useState(false);
  // nda-orica-art-settings-v1 (2027-01-01 未來指示): 初回オリカの
  // オート／カスタムはチケット下ではなく設定で変更する。
  // ガチャ側の初期表示は案内だけ。カスタム指示はイラストだけに
  // 反映し、仕様は今まで通り自動。設定変更は即時反映する。
  const [oricaArtSetting, setOricaArtSettingState] = useState(getOricaArtSetting);
  useEffect(() => {
    const sync = () => setOricaArtSettingState(getOricaArtSetting());
    window.addEventListener(ORICA_ART_SETTING_EVENT, sync);
    window.addEventListener("focus", sync);
    return () => { window.removeEventListener(ORICA_ART_SETTING_EVENT, sync); window.removeEventListener("focus", sync); };
  }, []);
  const oricaArtMode: OricaArtMode = oricaArtSetting.mode;
  // nda-orica-fresh-prompt-v1: 指示入力は名前→ダイヤル→オリカ判定後、
  // 毎回空欄から新規入力。保存して次回へ持ち越さない。
  const [oricaCustomArt, setOricaCustomArt] = useState("");
  const [pendingCustomArt, setPendingCustomArt] = useState<{ name: string; forceOriginal?: boolean; first?: boolean } | null>(null);
  // nda-orica-prompt-after-dial-v1 (2027-01-02 未來指示): オート／
  // カスタムの説明・表示はダイヤル前には出さず、ダイヤル後の
  // オリカ判定で初めて出す。設定からの変更は残す。
  const [oricaPromptMode, setOricaPromptMode] = useState<OricaArtMode>("auto");
  const hasOriginalMonster = cards.some((c) => c.classId !== "item" && isContestEligible(c));
  // nda-orica-fresh-prompt-v1 (2027-01-02 未來指示): 初回オリカは
  // ダイヤル後のオリカ判定でオート／カスタムを選ぶ。設定の
  // オート／カスタムは通常時（2枚目以降）用で、カスタムの時は
  // 判定後に毎回空欄から新規入力する。保存指示の自動適用はしない。
  const isFirstOriginal = cardsReady && !hasOriginalMonster;
  const customArtEligible = isFirstOriginal || oricaArtMode === "custom";
  // nda-ticket-note-remove-v1: 左の赤ポップアップは数秒で消す
  // （カスタム指示ダイアログ内のエラーは対象外）。
  useEffect(() => {
    if (!nameError || pendingCustomArt) return;
    const t = window.setTimeout(() => setNameError(null), 3500);
    return () => window.clearTimeout(t);
  }, [nameError, pendingCustomArt]);
  // nda-aikotoba-tutorial-v1 (2027-01-01 未來指示): チュートリアル中でも
  // 「データしょうきょ」「すべてスキップ」の実行が効くようにする。
  // 決定・チケット投入・生成開始のどの経路でも、段固定（モンスター／
  // SP）や名前ステップ判定より先にここで判定する。チケット不消費。
  function handlePasswordWord(): boolean {
    if (isDataEraseWord(name)) {
      setNameError(null);
      setNameConfirmed(false);
      setConfirmErase(true);
      return true;
    }
    if (isAllSkipWord(name)) {
      skipAllTutorial();
      setName("");
      setNameConfirmed(false);
      setNameError("チュートリアルをすべてスキップしたよ");
      return true;
    }
    return false;
  }
  function confirmName() {
    if (!name.trim()) {
      setNameError("名前を入れてね");
      document.getElementById("summon-name")?.focus({ preventScroll: true });
      return;
    }
    // nda-surume-deep-v4: 絵文字・記号だけ／長すぎる名前は
    // ガチャ前に理由を出して止める（生成失敗で詰まらせない）。
    if (!/[\p{L}\p{N}]/u.test(name.trim())) {
      setNameError("文字の名前を入れてね（絵文字・記号だけだとカードにできないよ）");
      document.getElementById("summon-name")?.focus({ preventScroll: true });
      return;
    }
    if (name.trim().length > 30) {
      setNameError("名前は30文字までにしてね（長いとカードで読めなくなるよ）");
      document.getElementById("summon-name")?.focus({ preventScroll: true });
      return;
    }
    // nda-aikotoba-monster-v1 / nda-aikotoba-tutorial-v1:
    // あいことば2件はカード生成に進めない（チケット不消費）。
    if (handlePasswordWord()) return;
    setNameError(null);
    setNameConfirmed(true);
    (document.activeElement as HTMLElement | null)?.blur?.();
    window.dispatchEvent(new CustomEvent("nda-name-confirmed", { detail: { type: "name-confirmed", name: name.trim() } }));
  }
  const [ticketDrag, setTicketDrag] = useState<{ active: boolean; target: "monster" | "item" | null }>({ active: false, target: null });
  const ticketDragRef = useRef<{ startX: number; startY: number; pointerId: number; posX: number; posY: number; minX: number; maxX: number; minY: number; maxY: number } | null>(null);
  // gacha-ticket-target-v1: mirror the hovered tier in a ref
  // so a fast flick-and-release still inserts into the tier
  // under the finger, even before React re-renders the state.
  const ticketTargetRef = useRef<"monster" | "item" | null>(null);
  // nda-iframe-drag-v2: 名前欄から掴んでもドラッグになる候補と、
  // window全体でmove/upを受けるための最新ハンドラ参照。
  // iframeではチュートリアル覆い等が要素へのmoveを奪い、
  // pointer captureも失敗し得るため要素任せにしない。
  const ticketElRef = useRef<HTMLDivElement | null>(null);
  const ticketCandidateRef = useRef<{ startX: number; startY: number; pointerId: number } | null>(null);
  const dragWindowHandlersRef = useRef<{ move: (e: PointerEvent) => void; up: (e: PointerEvent) => void; cancel: (e: PointerEvent) => void } | null>(null);
  const tierMonsterRef = useRef<HTMLDivElement | null>(null);
  const tierItemRef = useRef<HTMLDivElement | null>(null);
  const kindRef = useRef<"monster" | "item">("monster");
  // Ticket inserted into a tier; the card comes out only when
  // that tier's dial is dragged left -> right (2026-12-17).
  const [insertedKind, setInsertedKind] = useState<"monster" | "item" | null>(null);
  // nda-ticket-feed-v1 (2026-12-19): ダイヤル前のチケット投入
  // 演出は旧方式(切断・渦・回転縮小)を全削除し一から作り直し。
  // チケットが縦になって口(モンスター上段/SPカード下段)の真下へ
  // 移動し、上端から口へ吸い込まれて消える。吸い込みは
  // clip-pathで口より上を切り落とすので、口から下へ伸びない。
  const [ticketFeed, setTicketFeed] = useState<{ kind: "monster" | "item"; label: string; left: number; top: number; width: number; height: number; slotLeft: number; slotTop: number; slotW: number } | null>(null);
  const ticketFeedRef = useRef<HTMLDivElement | null>(null);
  const lastTicketFeedRef = useRef<{ kind: "monster" | "item"; label: string; left: number; top: number; width: number; height: number; slotLeft: number; slotTop: number; slotW: number } | null>(null);
  const [ticketReturn, setTicketReturn] = useState<{ kind: "monster" | "item"; label: string; left: number; top: number; width: number; height: number; slotLeft: number; slotTop: number; slotW: number } | null>(null);
  const ticketReturnRef = useRef<HTMLDivElement | null>(null);
  const ticketFeedSlotRef = useRef<HTMLDivElement | null>(null);
  // nda-ticket-vertical-v3: 投入演出〜ダイヤル中もチケット分の
  // 高さを残し、ガチャ機の大きさ・位置を通常時から変えない。
  const [ticketSpacerH, setTicketSpacerH] = useState(0);
  const [stageFreezeH, setStageFreezeH] = useState(0); // 投入〜ダイヤル中は舞台高さを固定し機体を小さくしない
  const ticketFeedTimerRef = useRef<number | null>(null);
  const ticketInsertPendingRef = useRef(false); // nda-ticket-feed-kb
  const [, setDialProgress] = useState(0); // nda-dial-behavior-v2: 表示はpaintDialが直接書く
  const dialProgressRef = useRef(0);
  // nda-dial-smooth-v1: ドラッグ中はReact stateを更新しない。
  // 以前はpointermoveのたびsetDialProgress＋刻みごとに
  // setDialTick（未使用カウンタ）でSummonView全体が再描画され、
  // 1メモリごとにカクカク固まっていた。回転・CSS変数・
  // chargeクラスはref経由でDOMへ直接書き、rAFで1フレームに
  // まとめる。state同期は離した時・完了時だけ。
  const dialCloseupRef = useRef<HTMLDivElement | null>(null);
  const dialBigRef = useRef<HTMLDivElement | null>(null);
  const dialWheelRef = useRef<HTMLSpanElement | null>(null);
  const dialPaintRafRef = useRef<number | null>(null);
  const dialReverseRef = useRef(false); // nda-dial-behavior-v2
  const dialPaintBucketRef = useRef(-1); // nda-dial-realdevice-v3
  function paintDial(progress: number) {
    // nda-dial-realdevice-v3: 毎フレーム書くのは車輪の回転だけ。
    // --dial-progress（CSS変数）を毎フレーム書き換えると配下全体の
    // スタイル再計算が走り、実機で回転が指に遅れてBGMまで途切れて
    // 聞こえていた。変数・aria・chargeクラスは1%刻みでだけ更新する。
    if (dialWheelRef.current) dialWheelRef.current.style.transform = `rotate(${progress * 360}deg)` // nda-dial-full-turn-v1 回り切った時だけ排出;
    // nda-dial-smooth-v2: 拡大も毎フレーム直接書く。1%刻みの
    // CSS変数＋transitionだと段差でガクガク上下に震えて見えた。
    if (dialBigRef.current) dialBigRef.current.style.scale = String(0.93 + progress * 0.11);
    const bucket = Math.round(progress * 100);
    if (bucket === dialPaintBucketRef.current) return;
    dialPaintBucketRef.current = bucket;
    const v = String(bucket / 100);
    dialCloseupRef.current?.style.setProperty("--dial-progress", v);
    const big = dialBigRef.current;
    if (big) {
      big.style.setProperty("--dial-progress", v);
      big.setAttribute("aria-valuenow", String(bucket));
      big.classList.toggle("gacha-dial-big--charge1", progress >= 0.25 && progress < 0.5);
      big.classList.toggle("gacha-dial-big--charge2", progress >= 0.5 && progress < 0.75);
      big.classList.toggle("gacha-dial-big--near", progress >= 0.75);
      big.classList.toggle("gacha-dial-big--final", progress >= 0.88); // nda-dial-heavy-feel-v1
      big.classList.toggle("gacha-dial-big--reverse", dialReverseRef.current); // nda-dial-behavior-v2
    }
  }
  // nda-dial-behavior-v2: ダイヤル表示の書き手はpaintDialだけ。
  // JSX側に古いdialProgressを書くと、ドラッグ中の再描画で
  // 回転・CSS変数・chargeクラスが巻き戻って透明化・跳ねに
  // 見えていた。表示直後（描画前）に現在値を塗る。
  useLayoutEffect(() => {
    if (insertedKind) paintDial(dialProgressRef.current);
  }, [insertedKind]);
  function schedulePaintDial() {
    if (dialPaintRafRef.current != null) return;
    dialPaintRafRef.current = requestAnimationFrame(() => {
      dialPaintRafRef.current = null;
      paintDial(dialProgressRef.current);
    });
  }
  // nda-polish-dial-reverse-v1: 逆回しは無反応だと壊れて
  // 見えるので、一定量回したら矢印とヒントで向きを教える。
  // nda-gacha-xshare-popup-v1: ガチャ画面の右下に、毎日ログインの
  // ガチャチケット100枚を祝うX共有ポップアップを1日1回だけ出す。
  const [xSharePopup, setXSharePopup] = useState(false);
  useEffect(() => {
    // nda-xshare-after-tutorial-v1: 最初のチュートリアル中は
    // 100枚ポップアップを出さず、終わってから出す。
    const today = new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
    let seen = "";
    try { seen = localStorage.getItem("nda-xshare-ticket-popup-date") ?? ""; } catch { /* storage unavailable */ }
    if (seen === today) return;
    let shown = false;
    const tryShow = () => {
      if (shown) return;
      const tutorialPending = !loadTutorialState().welcomed;
      const tutorialOnScreen = !!document.querySelector(".nda-conv-root");
      if (tutorialPending || tutorialOnScreen) return;
      shown = true;
      setXSharePopup(true);
    };
    const t = window.setTimeout(tryShow, 900);
    const id = window.setInterval(tryShow, 700);
    return () => { window.clearTimeout(t); window.clearInterval(id); };
  }, []);
  function closeXSharePopup() {
    setXSharePopup(false);
    try {
      localStorage.setItem(
        "nda-xshare-ticket-popup-date",
        new Date(Date.now() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10),
      );
    } catch { /* storage unavailable */ }
  }
  function shareTicketsOnX() {
    const text = "ガチャチケット100枚ゲット！\n毎日ログインで100枚もらえる名前ガチャ「ネームドットアリーナ」で、好きな名前を入れてカードを引こう！\nhttps://mirain11066-svg.github.io/name-dot-arena/\n#ネームドットアリーナ";
    // nda-xshare-app-first-v1: X共有はブラウザでなくアプリへ自動で飛ばす
    openViaApp(
      `twitter://post?message=${encodeURIComponent(text)}`,
      `https://x.com/intent/post?text=${encodeURIComponent(text)}`,
    );
    closeXSharePopup();
  }
  const [dialReverse, setDialReverse] = useState(false);
  function updateDialReverse(v: boolean) { // nda-dial-behavior-v2
    dialReverseRef.current = v;
    setDialReverse(v);
    schedulePaintDial();
  }
  const dialReverseAccumRef = useRef(0);
  // nda-gacha-tap-heavy-v1 (2026-12-18 ユーザー指示): ガチャ画像を
  // タップするとガタッと横に揺れて、選んだ重いガチャ機の音が鳴る。
  // transform は中央寄せの !important に負けるので、別プロパティの
  // translate を WAAPI で揺らす（中央位置は崩れない）。
  const machineArtRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => { void loadAudioBuffer(gachaHeavyTapSe); void loadAudioBuffer(cardGetSe); void loadAudioBuffer(dialCardDoorSe); void loadAudioBuffer(dialRatchetSe); }, []); // nda-dial-ratchet-jijiji-v1: ダイヤル音も先読みして即鳴らす
  function tapGachaMachine(e: React.PointerEvent<HTMLElement>) {
    if (phase !== "idle") return;
    // nda-gacha-shake-whole-v1: PCクリックでも揺れるよう、機体
    // 全体（モンスター/SP/QRリーダー/ダイヤル含む）を
    // 一体で揺らす。チケット投入後のダイヤル操作とQRボタン・
    // 入力欄だけは除く（投入前ダイヤル上クリックでも揺れる）。
    const target = e.target as HTMLElement;
    if (target.closest("input")) return;
    if (insertedKind && target.closest(".gacha-dial-hotspot")) return;
    playFileSe(gachaHeavyTapSe, 0.95); // nda-gacha-tap-instant-v1: 候補1の0.1〜0.5秒切り抜きを押した瞬間に即再生
    try { navigator.vibrate?.(16); } catch { /* no haptics */ }
    const el = machineArtRef.current;
    if (!el) return;
    // nda-gacha-shake-whole-v2: WAAPIのtranslate/rotate
    // キーフレームは一部ブラウザで無言で無視され、transformは
    // 中央寄せ!importantに負ける。CSSクラス+@keyframes
    // (translate/rotate個別プロパティ) で確実に機体全体
    // （モンスター/SP/QRリーダー/ダイヤル含む）を揺らす。
    el.classList.remove("gacha-2tier--tap-shake");
    void el.offsetWidth;
    el.classList.add("gacha-2tier--tap-shake");
    // nda-gacha-shake-whole-v3: CSSクラスだけでは実機で
    // 揺れなかったので、WAAPIでtransform自体を直接揺らす。
    // 中央寄せtranslateX(-50%)を含めたキーフレームなので
    // 位置は崩れず、機体全体（ラベル・QR含む）が一体で動く。
    try {
      el.getAnimations().forEach((a) => { if ((a as Animation & { id?: string }).id === "nda-gacha-tap-shake") a.cancel(); });
      const anim = el.animate([
        { transform: "translateX(-50%) rotate(0deg)" },
        { transform: "translateX(calc(-50% - 14px)) translateY(1px) rotate(-1.5deg)", offset: 0.18 },
        { transform: "translateX(calc(-50% + 12px)) rotate(1.3deg)", offset: 0.38 },
        { transform: "translateX(calc(-50% - 8px)) translateY(1px) rotate(-0.8deg)", offset: 0.58 },
        { transform: "translateX(calc(-50% + 5px)) rotate(0.5deg)", offset: 0.76 },
        { transform: "translateX(calc(-50% - 2px)) rotate(-0.2deg)", offset: 0.9 },
        { transform: "translateX(-50%) rotate(0deg)" },
      ], { duration: 420, easing: "cubic-bezier(.22,1.4,.36,1)" });
      anim.id = "nda-gacha-tap-shake";
    } catch { /* CSSクラス側の揺れに任せる */ }
    window.setTimeout(() => el.classList.remove("gacha-2tier--tap-shake"), 460);
  }
  const dialRatchetAtRef = useRef(0); // nda-dial-realdevice-v3
  const dialDragRef = useRef<{ startX: number; startY: number; pointerId: number; kind: "monster" | "item"; cx: number; cy: number; width: number; lastAngle: number; angleAccum: number; tick: number; base: number; lastX: number; lastY: number } | null>(null); // nda-dial-behavior-v2
  // nda-dial-heavy-feel-v1 (2026-12-30 未來「回す度にどんどん
  // ダイヤル大きくなるように。なんかダイヤルが軽くて回してる感が
  // 薄い」「大きくなるってかうーん、なんか工夫して」):
  // 刻みを細かくし、音程と振動を進捗で上げ、刻みごとに本体へ
  // 小さな反動を入れて重い機構を回す手応えにする。音量と最小
  // 間隔はBGMを覆わない範囲に留める。中心は固定したままなので
  // 拡大や反動で角度判定は暴れない。
  function dialTickFeedback(progress: number) {
    const now = performance.now();
    if (now - dialRatchetAtRef.current >= 70) {
      dialRatchetAtRef.current = now;
      playFileSe(dialRatchetSe, 0.5 + progress * 0.08, 0, 0.94 + progress * 0.24);
    }
    try {
      navigator.vibrate?.(progress >= 0.88 ? [10, 24, 14] : progress >= 0.5 ? 10 : 7);
    } catch { /* no haptics */ }
    // nda-dial-smooth-v2: 刻みごとの上下反動はガクガク震えて
    // 見えるので撤廃。手応えは音程・振動・発光・拡大で返す。
  }

  // Dial close-up (2026-12-17): the painted dial hotspot was
  // too small/misaligned to turn, so once the ticket is
  // inserted the dial zooms up to fill the screen. Dragging
  // left -> right (or clockwise around it) turns it with
  // ticks + vibration; a full turn ejects into the cinema.
  function dialStart(kind: "monster" | "item") {
    return (e: React.PointerEvent<HTMLElement>) => {
      if (phase !== "idle" || insertedKind !== kind) return;
      e.preventDefault();
      try { (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); } catch { /* iframe等で失敗してもwindow側で受ける */ }
      // nda-dial-realdevice-v3: 中心は大きなダイヤル本体で測る。
      // 機体側の小さいホットスポットを掴んだ時に中心がずれると
      // 角度判定が暴れて動きが変になる。ドラッグ中は中心を固定し、
      // 毎moveのgetBoundingClientRect（強制レイアウト）もやめる。
      const r = (dialBigRef.current ?? (e.currentTarget as HTMLElement)).getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      dialDragRef.current = {
        startX: e.clientX, startY: e.clientY, pointerId: e.pointerId, kind, cx, cy,
        width: Math.max(120, r.width),
        lastAngle: Math.atan2(e.clientY - cy, e.clientX - cx),
        angleAccum: 0, tick: Math.floor(dialProgressRef.current * 24), // nda-dial-heavy-feel-v1
        base: dialProgressRef.current, lastX: e.clientX, lastY: e.clientY,
      };
    };
  }
  function dialMove(e: { clientX: number; clientY: number; pointerId: number; preventDefault: () => void; getCoalescedEvents?: () => { clientX: number; clientY: number }[]; nativeEvent?: { getCoalescedEvents?: () => { clientX: number; clientY: number }[] } }) {
    const d = dialDragRef.current;
    if (!d || d.pointerId !== e.pointerId) return;
    e.preventDefault();
    // nda-dial-realdevice-v3: 実機では速く回すとpointermoveが
    // 間引かれて1イベントの角度が大きくなり、従来の「23度超は
    // 捨てる」で進捗が全く進まなかった（速いフリックで0%のまま
    // を再現）。間引かれた中間点（coalesced events）を全部処理し、
    // それでも大きい角度は、中心から遠い位置なら本物の速い回転
    // として認め、中心付近だけ重みを落として跳ねを防ぐ。
    // 進みは正味の角度だけ・360度（1周）回し切った時だけ排出。
    let points: { clientX: number; clientY: number }[] = [e];
    try {
      const coalesced = e.getCoalescedEvents?.() ?? e.nativeEvent?.getCoalescedEvents?.();
      if (coalesced && coalesced.length > 1) points = coalesced;
    } catch { /* coalesced非対応ブラウザは通常イベントで処理 */ }
    for (const pt of points) {
      if (!dialDragRef.current) return; // 排出済みなら残りは処理しない
      if (pt.clientX === d.lastX && pt.clientY === d.lastY) continue;
      d.lastX = pt.clientX; d.lastY = pt.clientY;
      const dx = pt.clientX - d.cx;
      const dy = pt.clientY - d.cy;
      const radius = Math.hypot(dx, dy);
      const angle = Math.atan2(dy, dx);
      let delta = angle - d.lastAngle;
      if (delta > Math.PI) delta -= Math.PI * 2;
      if (delta < -Math.PI) delta += Math.PI * 2;
      d.lastAngle = angle;
      // 中心に近いほど角度が暴れるので重みを落とす（0にはしない。
      // 中心付近を通る楕円軌跡で進捗が止まる問題の対策）。
      const weight = Math.min(1, Math.sqrt(radius / Math.max(28, d.width * 0.11)));
      delta *= weight;
      // 中心跨ぎの誤検出（ほぼ180度の跳び）だけは捨てる。
      if (Math.abs(delta) > 2.2) continue;
      if (delta < 0) {
        dialReverseAccumRef.current += delta;
        if (dialReverseAccumRef.current < -0.45 && !dialReverseRef.current) {
          updateDialReverse(true);
          try { navigator.vibrate?.([16, 30, 16]); } catch { /* no haptics */ }
        }
      } else if (delta > 0 && (dialReverseAccumRef.current !== 0 || dialReverseRef.current)) {
        dialReverseAccumRef.current = 0;
        updateDialReverse(false);
      }
      d.angleAccum += delta;
      const progress = Math.max(0, Math.min(1, d.base + d.angleAccum / ((360 * Math.PI) / 180)));
      dialProgressRef.current = progress;
      schedulePaintDial();
      // nda-dial-heavy-feel-v1: 15度刻み（終盤はさらに細かく）で
      // 音程・振動・反動を返す。音量・最小間隔はBGMを覆わない範囲。
      const tick = Math.floor(progress * 24) + (progress >= 0.75 ? Math.floor((progress - 0.75) * 24) : 0);
      if (tick > d.tick) dialTickFeedback(progress);
      d.tick = tick;
      if (progress >= 1) { dialFinish(d.kind); return; }
    }
  }
  function dialFinish(kind: "monster" | "item") {
    // nda-dial-full-turn-v1: 360度（1周）回し切った時だけ排出する。車輪の見た目回転も360度で一致。
    if (dialProgressRef.current < 1) return;
    dialDragRef.current = null;
    dialReverseAccumRef.current = 0;
    updateDialReverse(false);
    dialProgressRef.current = 1;
    setDialProgress(1);
    paintDial(1);
    playCoinFanfare();
    try { navigator.vibrate?.([30, 40, 60]); } catch { /* no haptics */ }
    setInsertedKind(null);
    emitTut("dial-done", { kind });
    void submit(kind);
    window.setTimeout(() => { dialProgressRef.current = 0; setDialProgress(0); }, 700);
  }
  function dialEnd(e: { clientX: number; clientY: number; pointerId: number; preventDefault: () => void }) {
    const d = dialDragRef.current;
    if (!d || d.pointerId !== e.pointerId) return;
    dialDragRef.current = null;
    // nda-dial-behavior-v2: 離しただけ・タップだけでは進まない。
    // 以前は92%で離すと排出、タップ1回で20%進んでいた。
    setDialProgress(dialProgressRef.current);
    paintDial(dialProgressRef.current);
    if (dialProgressRef.current >= 1) dialFinish(d.kind);
  }

  // nda-polish-pointer-cancel-v1: OSジェスチャ等でpointercancelが
  // 来たら「離した」扱いにしない。ダイヤルはラチェット位置のまま
  // 手を離すだけ（92%以上でも誤発動させない）。
  function dialCancel(e: { clientX: number; clientY: number; pointerId: number; preventDefault: () => void }) {
    const d = dialDragRef.current;
    if (!d || d.pointerId !== e.pointerId) return;
    dialDragRef.current = null;
    setDialProgress(dialProgressRef.current); // nda-dial-smooth-v1
    paintDial(dialProgressRef.current); // nda-dial-behavior-v2
  }
  function dialKey(kind: "monster" | "item") {
    return (e: React.KeyboardEvent<HTMLElement>) => {
      if (phase !== "idle" || insertedKind !== kind) return;
      // gacha-dial-esc-v1: Esc takes the ticket back out,
      // same as the 取り出す button, without reaching for it.
      if (e.key === "Escape") {
        e.preventDefault();
        ejectTicket();
        return;
      }
      // nda-gacha-no-enter-v1 (player request 2026-12-19
      // 「Enterでガチャできないように」): Enterではダイヤルは
      // 進まない。回す操作でのみガチャが進む。
      if (e.key === "Enter") { e.preventDefault(); return; }
      if (e.key !== "ArrowRight" && e.key !== " ") return;
      e.preventDefault();
      const progress = Math.min(1, dialProgressRef.current + 0.125);
      dialProgressRef.current = progress;
      setDialProgress(progress);
      paintDial(progress); // nda-dial-behavior-v2
      dialTickFeedback(progress); // nda-dial-heavy-feel-v1 キー操作でも同じ手応え
      if (progress >= 1) dialFinish(kind);
    };
  }
  // nda-polish-dial-eject-focus-v1: 取り出したらチケットへ
  // フォーカスを戻し、↑/↓でそのまま入れ直せるようにする
  // （ダイヤルが消えるとフォーカスが虚空に落ちていた）。
  function ejectTicket() {
    // nda-dial-smooth-v1: ワンタップ削除時に残ったdialAutoRef参照を除去（取り出すで例外になっていた）
    if (dialPaintRafRef.current != null) { cancelAnimationFrame(dialPaintRafRef.current); dialPaintRafRef.current = null; }
    emitTut("eject");
    dialReverseAccumRef.current = 0;
    updateDialReverse(false);
    dialProgressRef.current = 0;
    setDialProgress(0);
    // nda-ticket-return-v1: 入れた口からチケットが出てきて
    // 元の初期位置へ戻る演出をしてから通常チケットに戻す。
    const back = lastTicketFeedRef.current;
    setInsertedKind(null);
    setTicketPos({ x: 0, y: 0 });
    if (back) {
      setTicketReturn(back);
      playCoinTick(0.7);
      window.setTimeout(() => {
        setTicketReturn(null);
        document.getElementById("platinum-ticket")?.focus({ preventScroll: true });
      }, 1450);
    } else {
      requestAnimationFrame(() => {
        document.getElementById("platinum-ticket")?.focus({ preventScroll: true });
      });
    }
  }
  useEffect(() => {
    const el = ticketReturnRef.current;
    if (!ticketReturn || !el) return;
    const { left, top, width: W, height: H, slotLeft, slotTop, slotW } = ticketReturn;
    const cx = left + W / 2;
    const cy = top + H / 2;
    const scale = slotW / H;
    const visualH = W * scale;
    const dx = slotLeft - cx;
    const dy = slotTop + visualH / 2 - cy;
    const at = (x: number, y: number, r: number, sc: number) =>
      `translate(${x}px, ${y}px) rotate(${r}deg) scale(${sc})`;
    let anim: Animation | null = null;
    try { anim = el.animate([
      { transform: at(dx, dy - visualH, -90, scale), clipPath: "inset(0 100% 0 0)", opacity: 1, offset: 0 },
      { transform: at(dx, dy - visualH * 0.55, -90, scale), clipPath: "inset(0 55% 0 0)", opacity: 1, offset: 0.22 },
      { transform: at(dx, dy, -90, scale), clipPath: "inset(0 0% 0 0)", opacity: 1, offset: 0.42 },
      { transform: at(dx, dy, -90, scale), clipPath: "inset(0 0% 0 0)", opacity: 1, offset: 0.54 },
      { transform: at(dx * 0.5, dy * 0.32 - 34, -90, (1 + scale) / 2), clipPath: "inset(0 0% 0 0)", opacity: 1, offset: 0.72 },
      { transform: at(0, -20, -4, 1.03), clipPath: "inset(0 0% 0 0)", opacity: 1, offset: 0.9 },
      { transform: at(0, 0, -1, 1), clipPath: "inset(0 0% 0 0)", opacity: 1, offset: 1 },
    ], { duration: 1400, easing: "cubic-bezier(.3,.02,.45,1)", fill: "both" }); } catch { /* ignore */ }
    return () => { anim?.cancel(); };
  }, [ticketReturn]);
  function clearTicket() {
    setName(""); setNameError(null);
    // nda-polish-ticket-clear-v1: 消したらすぐ打ち直せるよう
    // 名前欄へカーソルを戻す。
    document.getElementById("summon-name")?.focus();
  }
  // nda-iframe-drag-v2: ドラッグ/ダイヤルのmove・up・cancelは
  // windowでも受ける。iframe・チュートリアル覆い・capture失敗でも
  // 途中で止まらない。要素側ハンドラと二重に来ても同じ座標の
  // 再処理で無害（upはref消去済みなら即return）。
  dragWindowHandlersRef.current = {
    move: (e) => { ticketDragMove(e); dialMove(e); },
    up: (e) => { ticketDragEnd(e); dialEnd(e); },
    cancel: (e) => { ticketDragCancel(e); dialCancel(e); },
  };
  useEffect(() => {
    const move = (e: PointerEvent) => dragWindowHandlersRef.current?.move(e);
    const up = (e: PointerEvent) => dragWindowHandlersRef.current?.up(e);
    const cancel = (e: PointerEvent) => dragWindowHandlersRef.current?.cancel(e);
    window.addEventListener("pointermove", move, { passive: false });
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", cancel);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", cancel);
    };
  }, []);
  function ticketDragStart(e: React.PointerEvent<HTMLElement>) {
    if (phase !== "idle") return;
    if ((e.target as HTMLElement).closest("button")) return;
    // nda-iframe-drag-v2: 名前欄はチケットの大半を占めるので、
    // そこを掴んで動かしたらドラッグ開始（クリックだけなら入力）。
    if ((e.target as HTMLElement).closest("input")) {
      ticketCandidateRef.current = { startX: e.clientX, startY: e.clientY, pointerId: e.pointerId };
      return;
    }
    e.preventDefault();
    try { (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); } catch { /* window側で受ける */ }
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const baseLeft = r.left - ticketPos.x;
    const baseTop = r.top - ticketPos.y;
    ticketDragRef.current = {
      startX: e.clientX, startY: e.clientY, pointerId: e.pointerId,
      posX: ticketPos.x, posY: ticketPos.y,
      minX: 6 - baseLeft,
      maxX: window.innerWidth - 6 - (baseLeft + r.width),
      minY: 6 - baseTop,
      maxY: window.innerHeight - 96 - (baseTop + r.height),
    };
    ticketTargetRef.current = null;
    setTicketDrag({ active: true, target: null });
  }
  function ticketDragMove(e: { clientX: number; clientY: number; pointerId: number; preventDefault: () => void }) {
    // 名前欄から掴んで8px以上動いたらチケットドラッグへ昇格
    const cand = ticketCandidateRef.current;
    if (!ticketDragRef.current && cand && cand.pointerId === e.pointerId
        && Math.hypot(e.clientX - cand.startX, e.clientY - cand.startY) >= 8) {
      ticketCandidateRef.current = null;
      const el = ticketElRef.current;
      if (el) {
        (document.activeElement as HTMLElement | null)?.blur?.();
        try { el.setPointerCapture(e.pointerId); } catch { /* window側で受ける */ }
        const r = el.getBoundingClientRect();
        const baseLeft = r.left - ticketPos.x;
        const baseTop = r.top - ticketPos.y;
        ticketDragRef.current = {
          startX: cand.startX, startY: cand.startY, pointerId: e.pointerId,
          posX: ticketPos.x, posY: ticketPos.y,
          minX: 6 - baseLeft, maxX: window.innerWidth - 6 - (baseLeft + r.width),
          minY: 6 - baseTop, maxY: window.innerHeight - 96 - (baseTop + r.height),
        };
        ticketTargetRef.current = null;
        setTicketDrag({ active: true, target: null });
      }
    }
    const d = ticketDragRef.current;
    if (!d || d.pointerId !== e.pointerId) return;
    e.preventDefault();
    const x = Math.max(d.minX, Math.min(d.maxX, d.posX + e.clientX - d.startX));
    const y = Math.max(d.minY, Math.min(d.maxY, d.posY + e.clientY - d.startY));
    setTicketPos({ x, y });
    const inside = (el: HTMLDivElement | null) => {
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    };
    const rawTarget = inside(tierMonsterRef.current) ? "monster" : inside(tierItemRef.current) ? "item" : null;
    // nda-tutorial-slot-lock-v1: チュートリアル中は段が固定。
    // 間違った段の上では光らず・音もせず、入れられない。
    const slotLock = tutorialSlotLock();
    const target = slotLock && rawTarget !== slotLock ? null : rawTarget;
    if (target !== ticketTargetRef.current) {
      ticketTargetRef.current = target;
      // Entering a tier clicks + buzzes lightly, so the hand
      // feels the slot catch before letting go.
      if (target) {
        playCoinTick(target === "monster" ? 0.55 : 0.3);
        try { navigator.vibrate?.(10); } catch { /* no haptics */ }
      }
    }
    setTicketDrag({ active: true, target });
  }
  function ticketDragEnd(e: { clientX: number; clientY: number; pointerId: number; preventDefault: () => void }) {
    const cand = ticketCandidateRef.current;
    ticketCandidateRef.current = null;
    const d = ticketDragRef.current;
    if (!d || d.pointerId !== e.pointerId) {
      // nda-surume-usability-v1: 名前欄（チケットの大半）を
      // クリックしても投入できる。名前段では入力を邪魔しない。
      if (cand && cand.pointerId === e.pointerId
          && Math.hypot(e.clientX - cand.startX, e.clientY - cand.startY) < 10
          && name.trim()) {
        const lock = tutorialSlotLock();
        const stepId = tutorialStepId();
        if (lock && stepId?.endsWith("-ticket")) insertTicket(lock);
        else if (!lock && nameConfirmed) insertTicket("monster");
      }
      return;
    }
    ticketDragRef.current = null;
    const target = ticketTargetRef.current;
    ticketTargetRef.current = null;
    setTicketDrag({ active: false, target: null });
    // No home position: wherever it was dropped, it stays.
    if (target) insertTicket(target);
    // nda-iframe-click-insert-v1: iframe/PCマウスでドラッグが
    // 効かない環境向け。チュートリアル中はチケットを
    // クリック/タップするだけでも固定段へ入る。
    else if (Math.hypot(e.clientX-d.startX, e.clientY-d.startY) < 10) {
      const lock = tutorialSlotLock();
      if (lock && name.trim()) insertTicket(lock);
      else if (!lock && nameConfirmed && name.trim()) insertTicket("monster");
    }
  }
  // nda-polish-pointer-cancel-v1: 中断時は段の上であっても
  // 挿入しない（置いた場所に残るだけ）。
  function ticketDragCancel(e: { clientX: number; clientY: number; pointerId: number; preventDefault: () => void }) {
    ticketCandidateRef.current = null;
    const d = ticketDragRef.current;
    if (!d || d.pointerId !== e.pointerId) return;
    ticketDragRef.current = null;
    ticketTargetRef.current = null;
    setTicketDrag({ active: false, target: null });
  }
  function insertTicket(target: "monster" | "item") {
    // nda-aikotoba-tutorial-v1: チュートリアルの名前ステップ／段固定で
    // 投入が止まる前に、あいことば2件を実行する。
    if (handlePasswordWord()) return;
    // nda-tutorial-slot-lock-v1: チュートリアルのモンスター
    // 段では下の段（SPカード）に、SPカード段では上の段に
    // 入れられない。ドラッグ・キーどちらもここで止める。
    const slotLock = tutorialSlotLock();
    if (slotLock && slotLock !== target) return;
    // nda-tutorial-act-v1: 名前入力ステップでは投入させない（決定が先）
    // nda-tutorial-cancel-ticket-v1: 確定済みなら旧保存の名前ステップでも投入可
    if (tutorialStepId()?.endsWith("-name") && !nameConfirmed) return;
    if (!name.trim()) {
      // nda-polish-ticket-empty-shake-v1: an empty ticket
      // dropped on a tier shakes and puts the cursor back
      // in the name field instead of silently refusing.
      setNameError("名前を入れてね");
      try { navigator.vibrate?.([24, 40, 24]); } catch { /* no haptics */ }
      requestAnimationFrame(() => {
        document.getElementById("summon-name")?.focus({ preventScroll: true });
      });
      return;
    }
    if (ticketFeed || ticketInsertPendingRef.current) return;
    // nda-ticket-feed-kb: キーボードが閉じる前に測ると、
    // 閉じた後のレイアウトとずれてチケットが下へ入り機体が
    // 上に小さく見えた。先に閉じ、落ち着いてから測って始める。
    const ae = document.activeElement as HTMLElement | null;
    if (ae && (ae.tagName === "INPUT" || ae.tagName === "TEXTAREA")) {
      ticketInsertPendingRef.current = true;
      ae.blur();
      // nda-ticket-feed-kb2: 固定360msではiOSのキーボード閉じ
      // アニメーション途中で測ってしまい、投入先が下へずれた。
      // ビューポート高さが安定するまで待ってから測る。
      const viewH = () => Math.round(window.visualViewport?.height ?? window.innerHeight);
      let lastH = viewH();
      let stable = 0;
      let waited = 0;
      const tick = () => {
        waited += 50;
        const h = viewH();
        stable = h === lastH ? stable + 1 : 0;
        lastH = h;
        if (stable >= 3 || waited >= 1100) {
          ticketInsertPendingRef.current = false;
          insertTicket(target);
          return;
        }
        window.setTimeout(tick, 50);
      };
      window.setTimeout(tick, 50);
      return;
    }
    kindRef.current = target;
    setSummonKind(target);
    setNameError(null);
    dialProgressRef.current = 0;
    setDialProgress(0);
    // 切れて吸い込まれる: 今のチケット位置から投入口
    // （段の中央）までの差分を測って演出へ渡す。
    const ticketEl = document.getElementById("platinum-ticket");
    const tierEl = target === "monster" ? tierMonsterRef.current : tierItemRef.current;
    if (!ticketEl || !tierEl) {
      setTicketPos({ x: 0, y: 0 });
      setInsertedKind(target);
      emitTut("ticket-inserted", { kind: target });
      return;
    }
    // キーボードが開いたままだと画面高さが縮んで機体まで
    // 小さくなるので、投入前に閉じる。
    (document.activeElement as HTMLElement | null)?.blur?.();
    const tr = ticketEl.getBoundingClientRect();
    const sr = tierEl.getBoundingClientRect();
    setTicketSpacerH(tr.height + 6);
    const stageEl = tierEl.closest(".gacha-stage") as HTMLElement | null;
    if (stageEl) setStageFreezeH(stageEl.getBoundingClientRect().height);
    // nda-ticket-slot-per-tier-v1: 投入口はダイヤル中心ではなく、
    // 各段のダイヤル下のスリット。モンスター上段/SPカード下段で分ける。
    const machineEl = tierEl.parentElement as HTMLElement | null;
    const mr = machineEl?.getBoundingClientRect() ?? sr;
    const slotLeft = mr.left + mr.width / 2;
    // 口は写真IMG_9108の「ココ」2箇所。機体絵実測:
    // モンスター口37.6%・SPカード口77.2%(各ダイヤルのすぐ上)。
    const slotTop = mr.top + mr.height * (target === "monster" ? 0.376 : 0.772);
    const slotW = Math.max(54, Math.min(112, mr.width * 0.3));
    lastTicketFeedRef.current = {
      kind: target,
      label: name.trim(),
      left: tr.left, top: tr.top, width: tr.width, height: tr.height,
      slotLeft,
      slotTop,
      slotW,
    };
    setTicketFeed({
      kind: target,
      label: name.trim(),
      left: tr.left, top: tr.top, width: tr.width, height: tr.height,
      slotLeft,
      slotTop,
      slotW,
    });
    emitTut("ticket-inserted", { kind: target });
    playCoinTick(0.85);
    window.setTimeout(() => playFileSe(dialRatchetSe, 0.55), 700);
    window.setTimeout(() => playFileSe(gachaHeavyTapSe, 0.8), 1420);
    try { navigator.vibrate?.([18, 40, 30, 60, 70]); } catch { /* no haptics */ }
    // nda-ticket-feed-v2: 視差軽減ONの実機で160msに縮んで
    // 縦チケットが見えなかった。ガチャ演出と同じく例外にして
    // 常にフル尺で見せる。
    if (ticketFeedTimerRef.current) window.clearTimeout(ticketFeedTimerRef.current);
    ticketFeedTimerRef.current = window.setTimeout(() => {
      ticketFeedTimerRef.current = null;
      setTicketFeed(null);
      // ガチャ後はデフォルト位置に戻る（置いた場所に残さない）。
      setTicketPos({ x: 0, y: 0 });
      setInsertedKind(target);
    }, 1560);
  }
  // nda-ticket-feed-v1: 投入アニメーション本体(WAAPI)。
  // 1) 浮き上がって縦(-90度)になり、口の真下へ移動。
  //    縦チケットの上端が口にちょうど触れる位置で止まる。
  // 2) そのまま上へ吸い込まれる。clip-pathの右インセット
  //    (回転後は上側)を移動量と同率で増やすので、口より上に
  //    出た部分は見えず、下端だけが口へ近づいて消える。
  useEffect(() => {
    const el = ticketFeedRef.current;
    if (!ticketFeed || !el) return;
    const { left, top, width: W, height: H, slotLeft, slotTop, slotW } = ticketFeed;
    const cx = left + W / 2;
    const cy = top + H / 2;
    const scale = slotW / H; // 縦になった時の横幅 = 口の幅
    const visualH = W * scale; // 縦になった時の高さ
    const dx = slotLeft - cx;
    const dy = slotTop + visualH / 2 - cy; // 上端が口に触れる中心位置
    const total = 1500; // nda-ticket-feed-v2: 視差軽減でも縮めない
    const at = (x: number, y: number, r: number, sc: number) =>
      `translate(${x}px, ${y}px) rotate(${r}deg) scale(${sc})`;
    let anim: Animation | null = null;
    try { anim = el.animate([
      { transform: at(0, 0, -1, 1), clipPath: "inset(0 0% 0 0)", opacity: 1, offset: 0 },
      { transform: at(0, -20, -4, 1.03), clipPath: "inset(0 0% 0 0)", opacity: 1, offset: 0.14 },
      { transform: at(dx * 0.5, dy * 0.32 - 34, -90, (1 + scale) / 2), clipPath: "inset(0 0% 0 0)", opacity: 1, offset: 0.34 },
      { transform: at(dx, dy, -90, scale), clipPath: "inset(0 0% 0 0)", opacity: 1, offset: 0.42 },
      { transform: at(dx, dy, -90, scale), clipPath: "inset(0 0% 0 0)", opacity: 1, offset: 0.54 },
      { transform: at(dx, dy - visualH * 0.45, -90, scale), clipPath: "inset(0 45% 0 0)", opacity: 1, offset: 0.78 },
      { transform: at(dx, dy - visualH * 0.82, -90, scale), clipPath: "inset(0 82% 0 0)", opacity: 1, offset: 0.92 },
      { transform: at(dx, dy - visualH, -90, scale), clipPath: "inset(0 100% 0 0)", opacity: 1, offset: 1 },
    ], { duration: total, easing: "cubic-bezier(.45,.02,.3,1)", fill: "both" }); } catch { el.style.transform = at(dx, dy, -90, scale); el.style.opacity = "1"; }
    const slot = ticketFeedSlotRef.current;
    const slotAnim = slot?.animate([
      { opacity: 0, transform: "translate(-50%,-50%) scaleX(.35)", offset: 0 },
      { opacity: 0, transform: "translate(-50%,-50%) scaleX(.35)", offset: 0.36 },
      { opacity: 1, transform: "translate(-50%,-50%) scaleX(1)", offset: 0.46 },
      { opacity: 1, transform: "translate(-50%,-50%) scaleX(1)", offset: 0.92 },
      { opacity: 0, transform: "translate(-50%,-50%) scaleX(.6)", offset: 1 },
    ], { duration: total, easing: "ease-out", fill: "both" });
    return () => { anim?.cancel(); slotAnim?.cancel(); };
  }, [ticketFeed]);
  // nda-polish-ticket-keyboard-v1: PCではドラッグしなくても
  // チケットにフォーカスして ↑=上の段、↓=下の段へ
  // 入れられる。名前欄・ボタン内のキーは邪魔しない。
  // nda-gacha-no-enter-v1: Enterでは投入しない。
  function ticketKey(e: React.KeyboardEvent<HTMLElement>) {
    if (phase !== "idle") return;
    if ((e.target as HTMLElement).closest("input, button")) return;
    if (e.key === "Enter") { e.preventDefault(); confirmName(); return; }
    if (e.key === "ArrowUp") {
      e.preventDefault(); insertTicket("monster");
    } else if (e.key === "ArrowDown") {
      e.preventDefault(); insertTicket("item");
    }
  }
  // nda-polish-ticket-resize-clamp-v1: チケットは置いた場所に
  // 残る仕様なので、画面回転・ウィンドウ縮小で画面外に
  // 取り残されたら、ドラッグ時と同じ余白の内側へ戻す。
  useEffect(() => {
    const clampTicket = () => {
      if (ticketDragRef.current) return;
      const el = document.getElementById("platinum-ticket");
      if (!el) return;
      const r = el.getBoundingClientRect();
      let dx = 0;
      let dy = 0;
      if (r.right > window.innerWidth - 6) dx = window.innerWidth - 6 - r.right;
      if (r.left + dx < 6) dx = 6 - r.left;
      if (r.bottom > window.innerHeight - 96) dy = window.innerHeight - 96 - r.bottom;
      if (r.top + dy < 6) dy = 6 - r.top;
      if (dx !== 0 || dy !== 0) {
        setTicketPos((p) => ({ x: p.x + dx, y: p.y + dy }));
      }
    };
    window.addEventListener("resize", clampTicket);
    window.addEventListener("orientationchange", clampTicket);
    return () => {
      window.removeEventListener("resize", clampTicket);
      window.removeEventListener("orientationchange", clampTicket);
    };
  }, []);
  const [chartOpen, setChartOpen] = useState(false);
  // PC right side showcase: one favourite card's artwork
  // alone (no card UI) decorating the summon screen under
  // the avatar. The choice persists on this device, like
  // the favourites themselves.
  const [showcaseId, setShowcaseId] = useState<number | null>(() => {
    try {
      const raw = window.localStorage.getItem("nda-showcase-card-v1");
      const n = raw ? Number(raw) : NaN;
      return Number.isFinite(n) ? n : null;
    } catch {
      return null;
    }
  });
  const [showcasePickerOpen, setShowcasePickerOpen] = useState(false);
  // The picker opens as its own collection frame (player
  // request 2026-12-15): the album of owned cards in a
  // separate window, ★ favourites first, with a name search
  // and an all-cards toggle so any owned card can be picked
  // (picking one also marks it ★).
  const [pickerQuery, setPickerQuery] = useState("");
  const [pickerFavOnly, setPickerFavOnly] = useState(true);
  // Render the album a page at a time so a 300-card
  // collection does not mount every illustration at once.
  const [pickerLimit, setPickerLimit] = useState(72);
  const showcaseCard = cards.find((c) => c.id === showcaseId) ?? null;
  const favoriteIds = loadFavorites();
  const favoriteCards = cards.filter((c) => favoriteIds.has(c.id));
  const pickerCards = (pickerFavOnly ? favoriteCards : cards).filter(
    (c) => !pickerQuery.trim() || c.name.includes(pickerQuery.trim()),
  );
  function openShowcasePicker() {
    setPickerQuery("");
    setPickerLimit(72);
    setPickerFavOnly(favoriteCards.length > 0);
    setShowcasePickerOpen(true);
  }
  function pickShowcase(id: number | null) {
    setShowcaseId(id);
    setShowcasePickerOpen(false);
    if (id != null && !favoriteIds.has(id)) {
      saveFavorites(new Set([...favoriteIds, id]));
    }
    try {
      if (id == null) window.localStorage.removeItem("nda-showcase-card-v1");
      else window.localStorage.setItem("nda-showcase-card-v1", String(id));
    } catch {
      // Storage unavailable; the choice just won't persist.
    }
  }
  const { energy: summonEnergy, loaded: energyLoaded } = useSummonEnergy();
  const energyEmpty = energyLoaded && summonEnergy <= 0;
  // SPガチャは常時解放 (player request 2026-12-15).


  // Illustration-first reveal (player, 2026-12-15): the card
  // is output only after its real illustration has been
  // completely generated and loaded/decoded — never
  // art-less, never a 仮イラスト, however long generation
  // takes. If generation cannot complete after repeated
  // attempts, the summon stays on the magic circle and
  // offers a retry; the card is still not shown. While
  // waiting, the summon stays in its charge/materialize
  // phases over the magic circle.
  const [artReady, setArtReady] = useState(false);
  const [artFailed, setArtFailed] = useState(false);
  // nda-orica-art-reliable-v1: 90秒は「失敗」ではなく自動継続の案内。
  const [artSlow, setArtSlow] = useState(false);
  const artRunTokenRef = useRef(-1);
  const summonTokenRef = useRef(0);
  // nda-polish-submit-lock-v1: Enter連打・候補連打でサモンが
  // 二重発火しないよう、開始から結果が出るまで鍵をかける
  // （候補確認の待ち時間中もphaseはidleのままだった）。
  const submitLockRef = useRef(false);
  // Generation rate-limit wait (e.g. ~45s): the summon stays
  // on 「ガチャ中…」, shows the rough remaining wait, resumes
  // automatically, and can be cancelled (energy refunded —
  // energy is spent only on a successful summon).
  const [artWaitSec, setArtWaitSec] = useState(0);
  // nda-surume-usability-v1: 生成直後のキャンセル誤押し防止。
  const [cancelArmed, setCancelArmed] = useState(false);
  useEffect(() => {
    if (phase !== "charge" && phase !== "materialize") { setCancelArmed(false); return; }
    setCancelArmed(false);
    const t = window.setTimeout(() => setCancelArmed(true), 3000);
    return () => window.clearTimeout(t);
  }, [phase === "charge" || phase === "materialize"]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const onWait = (e: Event) => {
      const seconds = (e as CustomEvent<{ seconds?: number }>).detail?.seconds;
      if (typeof seconds === "number" && seconds > 0) setArtWaitSec(Math.ceil(seconds));
    };
    window.addEventListener("nda-art-wait", onWait);
    return () => window.removeEventListener("nda-art-wait", onWait);
  }, []);
  useEffect(() => {
    if (artWaitSec <= 0) return;
    const t = window.setTimeout(() => setArtWaitSec((v) => Math.max(0, v - 1)), 1000);
    return () => window.clearTimeout(t);
  }, [artWaitSec]);

  async function cancelSummonWait() {
    emitTut("cancel");
    submitLockRef.current = false;
    setGachaBusy(false);
    // nda-tutorial-cancel-ticket-v1: キャンセル後はチケット投入から
    // やり直せる状態に戻す（名前は確定済みのまま、投入口は空に）。
    setInsertedKind(null);
    setTicketFeed(null);
    setTicketReturn(null);
    setTicketPos({ x: 0, y: 0 });
    ticketInsertPendingRef.current = false;
    if (name.trim()) setNameConfirmed(true);
    const cardId = summoned?.card.id;
    summonTokenRef.current += 1;
    setArtWaitSec(0);
    setPhase("idle");
    setSummoned(null);
    setArtReady(false);
    setArtFailed(false);
    setArtSlow(false);
    artRunTokenRef.current = -1;
    if (cardId != null && summoned && !summoned.alreadyOwned) {
      try {
        await api.cancelSummon({ id: cardId });
      } catch {
        // Refund is best-effort; the card stays art-pending
        // in the collection and finishes later either way.
      }
      void queryClient.invalidateQueries();
    }
  }

  function awaitIllustration(data: SummonResult, token: number) {
    // nda-orica-art-reliable-v1: 同じ生成が走っている間は二重起動
    // しない（ensureIllustration側でも合流する二重の鍵）。
    if (artRunTokenRef.current === token) return;
    artRunTokenRef.current = token;
    setArtFailed(false);
    setArtSlow(false);
    // nda-orica-art-reliable-v1: 90秒経っても裏の生成は続いている。
    // 「失敗」表示で再試行を押させると生成が並行増殖して無料枠を
    // 食い合うので、自動継続の案内に変えてそのまま待たせる。
    // 本当に全段階が枯れた時だけ失敗表示＋再試行を出す。
    const timer = window.setTimeout(() => {
      if (summonTokenRef.current !== token) return;
      setArtSlow(true);
    }, 90_000);
    void ensureIllustration(data.card)
      .then((card) => {
        window.clearTimeout(timer);
        if (artRunTokenRef.current === token) artRunTokenRef.current = -1;
        if (summonTokenRef.current !== token) return;
        setSummoned((s) => (s && s.card.id === card.id ? { ...s, card } : s));
        setArtFailed(false);
        setArtSlow(false);
        setArtReady(true);
        void queryClient.invalidateQueries();
      })
      .catch(() => {
        window.clearTimeout(timer);
        if (artRunTokenRef.current === token) artRunTokenRef.current = -1;
        if (summonTokenRef.current !== token) return;
        setArtSlow(false);
        setArtFailed(true);
      });
  }

  const summon = useMutation({
    mutationFn: async (v: { n: string; kind: "monster" | "item"; forceOriginal?: boolean; customArtInstruction?: string }) => await api.generateCard({ name: v.n, mode: v.kind, tutorialGrant: isTutorialSummonStep(), ...(v.forceOriginal ? { forceOriginal: true } : {}), ...(v.kind === "monster" && v.customArtInstruction ? { customArtInstruction: v.customArtInstruction } : {}) }), // nda-orica-custom-after-v1 nda-world-unique-owner-v1
    onSuccess: (data) => {
      submitLockRef.current = false;
      // 高田健志's theme is not started here anymore: it
      // starts in submit(), at the ガチャする press itself.
      const token = ++summonTokenRef.current;
      setPreview(false);
      setArtReady(false);
      setSummoned(data);
      setPhase("charge");
      void queryClient.invalidateQueries();
      awaitIllustration(data, token);
      setTimeout(() => {
        if (summonTokenRef.current === token) setPhase("materialize");
      }, 4200);
    },
    onError: (e) => {
      emitTut("summon-error");
      submitLockRef.current = false;
      setGachaBusy(false);
      setNameError(
        e instanceof Error && (e.message.includes("チケット") || e.message.includes("エナジー")
          || e.message.includes("所持している") || e.message.includes("トレードに預け")
          || e.message.includes("一緒に持てない") || e.message.includes("サーバー"))
          ? e.message
          : "ガチャに失敗しました。もう一度試してください。",
      );
      setPhase("idle");
      void queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });

  const doorSePlayedForRef = useRef<number | null>(null);
  useEffect(() => {
    // nda-dial-card-door-v1: ダイヤル後、カードが出るとき重い扉＋ワクワク
    if (phase === "materialize" && summoned && doorSePlayedForRef.current !== summoned.card.id) {
      doorSePlayedForRef.current = summoned.card.id;
      playFileSe(dialCardDoorSe, 0.95);
    }
    if (phase === "idle") doorSePlayedForRef.current = null;
  }, [phase, summoned]);

  // nda-futon-cutin-v1: 布団ちゃんだけ、カード表示の前に
  // 暗転+金文字セリフカットインを挟む。専用BGMはカットイン
  // 開始と同時に頭から鳴らして文字送りと同期させ、カード
  // 表示後もそのまま流れ続ける (既存の1/10ダッキング維持)。
  // 発動条件は既存BGMと同じく所持済み再入手でも出す。
  // nda-saitama-cutin-v1: サイタマも同じくカード表示前に
  // 1行セリフカットインを挟む (音声なし・文字送りのみ、
  // 所持済み再入手でも出す。他カードでは出さない)。
  const futonCutinForRef = useRef(-1);
  useEffect(() => {
    if (phase === "materialize" && summoned && artReady) {
      const futon = isFutonCard(summoned.card);
      // nda-quote-cutin-v1: 既存専用4件以外で、セリフのある人物
      // キャラには名言・決め台詞カットイン。モンスター・オリジナルはなし。
      const quote = !futon && !isSaitamaCard(summoned.card) && !isGojoCard(summoned.card) && !isTojiCard(summoned.card)
        ? quoteCutinLine(summoned.card) : null;
      if ((futon || isSaitamaCard(summoned.card) || isGojoCard(summoned.card) || isTojiCard(summoned.card) || quote) && futonCutinForRef.current !== summonTokenRef.current) { // nda-gojo-cutin-v1 nda-toji-cutin-v1 nda-quote-cutin-v1
        futonCutinForRef.current = summonTokenRef.current;
        if (futon) playFutonTheme();
        setPhase("cutin");
      } else {
        setPhase("revealed");
      }
    }
  }, [phase, summoned, artReady]);

  // nda-quote-cutin-v1: カットイン対象が消えた等でphaseだけ
  // 残ったらカード表示へ進める（固まらせない）。
  useEffect(() => {
    if (phase !== "cutin" || !summoned) return;
    const has = isFutonCard(summoned.card) || isSaitamaCard(summoned.card)
      || isGojoCard(summoned.card) || isTojiCard(summoned.card) || !!quoteCutinLine(summoned.card);
    if (!has) setPhase("revealed");
  }, [phase, summoned]);

  // nda-gacha-generating-lock-v1 (2026-12-18): while a card is
  // generating, nothing but Cancel may react. A transparent
  // full-screen blocker (below) eats every tap/click, and the
  // top bar / bottom nav go inert so keyboard focus cannot
  // reach them either.
  useEffect(() => {
    if (phase !== "charge" && phase !== "materialize" && phase !== "cutin") return; // nda-futon-cutin-v1
    const locked = document.querySelectorAll<HTMLElement>(".rivals-nav, .topbar");
    locked.forEach((el) => { el.inert = true; });
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    return () => { locked.forEach((el) => { el.inert = false; }); };
  }, [phase]);

  const sePlayedForRef = useRef<number | null>(null);
  useEffect(() => {
    if (phase === "revealed" && summoned && sePlayedForRef.current !== summoned.card.id) {
      sePlayedForRef.current = summoned.card.id;
      emitTut("revealed", { kind: kindRef.current });
      // Land on the very top of the card first (player report
      // 2026-12-12: it opened slightly scrolled, half-hearted).
      document.querySelector(".summon-screen")?.scrollTo({ top: 0 });
      window.scrollTo({ top: 0 });
      playAcquisitionSe(summoned.card.rarity, summoned.alreadyOwned);
      vibrateCardGet(summoned.card.rarity, summoned.alreadyOwned);
      // nda-card-get-vibrate-v1: スマホだけポコポコ振動
      // (PCは振動なし。iPhone Safariはnavigator.vibrate
      // 未対応の可能性があり、その場合は鳴らない)
      try {
        if (window.matchMedia?.("(pointer: coarse)").matches) navigator.vibrate?.([18, 45, 18, 45, 30]);
      } catch { /* no haptics */ }
      // 高田健志 summoned through any alias / candidate pick:
      // if the press-start did not take (name variant, muted
      // element, BGM race), start his theme at the reveal of
      // this same summon — never at any other time.
      if (isTakadaCard(summoned.card) && !isTakadaThemePlaying()) playTakadaTheme();
      // nda-takada-title-v1: 初入手で称号「神を召喚せし者」と
      // ホームBGM「てーん」を入手（設定で選べるようになる）
      if (isTakadaCard(summoned.card) && !summoned.alreadyOwned) {
        unlockWithObtainPopup("homeBgm", "ホームBGM「てーん」", "nda-takada-bgm-unlocked"); // nda-obtain-popup-v1
        void api.setPlayerTitle({ titleId: "takada-god" }).catch(() => undefined);
      }
      // nda-yaju-inmu-v1: 野獣先輩が出たらINMU KING再生。
      // 既存所持者の再ガチャでもホームBGMを解放し、初入手で
      // 称号「淫夢厨」を付ける。
      if (isYajuCard(summoned.card) && !isYajuThemePlaying()) playYajuTheme();
      if (isYajuCard(summoned.card)) {
        unlockWithObtainPopup("homeBgm", "ホームBGM「INMU KING」", "nda-yaju-bgm-unlocked"); // nda-obtain-popup-v1
        if (!summoned.alreadyOwned) void api.setPlayerTitle({ titleId: "yaju-inmu" }).catch(() => undefined);
      }
      // nda-futonchan-theme-v1: 布団ちゃんが出たらBGM再生。
      if (isFutonCard(summoned.card) && !isFutonThemePlaying()) playFutonTheme();
      // nda-hiun-city-bgm-v1 / nda-hiun-city-bg-v1: SPカード
      // 「ヒウンシティ」をゲットしたらホームBGMとホーム背景
      // 「ヒウンシティ」を解放（既存所持者の再入手でも解放）。
      if (summoned.card.name.replace(/[\u3041-\u3096]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60)).includes("ヒウンシティ")) {
        unlockWithObtainPopup("homeBgm", "ホームBGM「ヒウンシティ」", "nda-hiun-city-bgm-unlocked"); // nda-obtain-popup-v1
        unlockWithObtainPopup("homeBg", "ホーム背景「ヒウンシティ」", "nda-hiun-city-bg-unlocked"); // nda-obtain-popup-v1
      }
      // nda-hailink-bgm-bg-v1: SPカード「ハイリンク」をゲットしたら
      // ホームBGMとホーム背景「ハイリンク」を解放（再入手でも解放）。
      if (summoned.card.name.replace(/[\u3041-\u3096]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0x60)).includes("ハイリンク")) {
        unlockWithObtainPopup("homeBgm", "ホームBGM「ハイリンク」", "nda-hailink-bgm-unlocked"); // nda-obtain-popup-v1
        unlockWithObtainPopup("homeBg", "ホーム背景「ハイリンク」", "nda-hailink-bg-unlocked"); // nda-obtain-popup-v1
      }
    }
    if (phase === "idle") sePlayedForRef.current = null;
  }, [phase, summoned]);

  async function submit(kind: "monster" | "item" = summonKind) {
    if (submitLockRef.current || phase !== "idle") return;
    kindRef.current = kind;
    setSummonKind(kind);
    const n = name.trim();
    if (!n) {
      setNameError("名前を入力してください");
      return;
    }
    // nda-aikotoba-tutorial-v1: 確定を経ず投入されても、SP段でも
    // あいことば2件はカード生成に進めない（チケット不消費）。
    if (handlePasswordWord()) return;
    if (energyEmpty && !isTutorialSummonStep()) {
      setNameError("ガチャチケットが足りないよ。毎日ログインで100枚もらえるよ");
      return;
    }
    submitLockRef.current = true;
    setGachaBusy(true);
    // 高田健志's theme starts with this very press, and only
    // when one of his names is being summoned. Any other name
    // never touches the theme audio at all.
    if (TAKADA_NAMES.some((t) => t.replace(/\s/g, "") === n.replace(/\s/g, ""))) playTakadaTheme();
    if (YAJU_NAMES.some((t) => t.replace(/\s/g, "") === n.replace(/\s/g, ""))) playYajuTheme(); // nda-yaju-inmu-v1
    // nda-futon-cutin-v1: 布団ちゃんの専用BGMは押下時でなく
    // カード表示直前のカットイン開始時に頭から鳴らす
    // (セリフと金文字の同期のため)。候補選択経由でも同じ。
    playSummonChargeSe();
    setNameError(null);
    setPreview(false);
    setSummoned(null);
    setSummonChoices(null);
    setPendingCustomArt(null);
    setArtReady(false);
    setArtFailed(false);
    summonTokenRef.current += 1;
    // Name collisions across works: when the typed name
    // belongs to fixed characters from more than one work,
    // the work titles float above the summoning circle and
    // the player picks which one to summon before anything
    // is generated.
    if (kind === "monster" && mode === "name") {
      try {
        const res = await api.summonCandidates({ name: n });
        // nda-world-unique-owner-v1: 候補が1つでも選択肢を出す
        // （オリジナルカードを生成も常に選べる）。
        if (res.candidates.length >= 1) {
          submitLockRef.current = false;
          setGachaBusy(false);
          setChuriaOwnedMsg(false);
          setSummonChoices({ name: n, candidates: res.candidates, originalOwnedByOther: res.originalOwnedByOther });
          emitTut("candidates", { kind });
          setPhase("idle");
          return;
        }
      } catch {
        // nda-world-unique-owner-v1: 所有権を確認できない時は
        // 一意性を破って確定しない。通信を直して再試行してもらう。
        submitLockRef.current = false;
        setGachaBusy(false);
        setNameError("サーバーで所有権を確認できなかったよ。通信環境を確認してもう一度試してね");
        setPhase("idle");
        return;
      }
    }
    // nda-orica-fresh-prompt-v1: 候補なし＝オリカ判定後。初回は
    // オート／カスタム選択、通常カスタムは毎回新規入力を出す。
    // 通常オートとSP（kind=item）では出さない。
    if (kind === "monster" && customArtEligible) {
      submitLockRef.current = false;
      setGachaBusy(false);
      setOricaCustomArt("");
      setOricaPromptMode(isFirstOriginal ? "auto" : "custom");
      setPendingCustomArt({ name: n, first: isFirstOriginal });
      setPhase("idle");
      return;
    }
    setPhase("charge");
    summon.mutate({ n, kind });
  }

  function pickCandidate(candidateName: string, ownedByOther?: boolean) {
    // nda-world-unique-owner-v1: 暗い候補は他プレイヤー所持。
    // タップでチュリア表示だけ出し、ガチャは進めない。
    if (ownedByOther) { setChuriaOwnedMsg(true); return; }
    if (submitLockRef.current) return;
    submitLockRef.current = true;
    setGachaBusy(true);
    playSummonChargeSe();
    setSummonChoices(null);
    setPendingCustomArt(null); // nda-orica-custom-after-v1 固定カードでは出さない
    setChuriaOwnedMsg(false);
    setPhase("charge");
    summon.mutate({ n: candidateName, kind: kindRef.current });
  }
  function pickOriginalCandidate() {
    if (!summonChoices) return;
    if (summonChoices.originalOwnedByOther) { setChuriaOwnedMsg(true); return; }
    if (submitLockRef.current) return;
    const typed = summonChoices.name;
    setSummonChoices(null);
    setChuriaOwnedMsg(false);
    // nda-orica-fresh-prompt-v1: オリジナル生成を選んだ＝オリカ判定後。
    if (customArtEligible) {
      setOricaCustomArt("");
      setOricaPromptMode(isFirstOriginal ? "auto" : "custom");
      setPendingCustomArt({ name: typed, forceOriginal: true, first: isFirstOriginal });
      setPhase("idle");
      return;
    }
    submitLockRef.current = true;
    setGachaBusy(true);
    playSummonChargeSe();
    setPhase("charge");
    summon.mutate({ n: typed, kind: "monster", forceOriginal: true });
  }
  function confirmCustomArt() {
    if (!pendingCustomArt || submitLockRef.current) return;
    const instruction = oricaCustomArt.trim().slice(0, 160);
    if (oricaPromptMode === "custom" && !instruction) {
      setNameError("カスタムのイラスト指示を入れてね");
      document.getElementById("orica-custom-art")?.focus({ preventScroll: true });
      return;
    }
    // nda-orica-layer-v1: 初回の選択で通常時用の設定は上書きしない。
    submitLockRef.current = true;
    setGachaBusy(true);
    playSummonChargeSe();
    setNameError(null);
    const pending = pendingCustomArt;
    setPendingCustomArt(null);
    setOricaCustomArt(""); // nda-orica-fresh-prompt-v1 入力は保存せず次回へ持ち越さない
    setPhase("charge");
    summon.mutate({ n: pending.name, kind: "monster", forceOriginal: pending.forceOriginal, ...(oricaPromptMode === "custom" ? { customArtInstruction: instruction } : {}) });
  }
  function cancelCustomArt() {
    setPendingCustomArt(null);
    setOricaCustomArt(""); // nda-orica-fresh-prompt-v1
    setNameError(null);
    setInsertedKind(null);
    setTicketFeed(null);
    setTicketReturn(null);
    setTicketPos({ x: 0, y: 0 });
    ticketInsertPendingRef.current = false;
    if (name.trim()) setNameConfirmed(true);
    setPhase("idle");
  }

  function reset() {
    if (summoned && !summoned.alreadyOwned) {
      flyPonun(document.querySelector<HTMLElement>(".summon-reveal-cardcol"), cardTabEl());
    }
    emitTut("reset");
    setNameConfirmed(false);
    submitLockRef.current = false;
    setGachaBusy(false);
    setPhase("idle");
    setPreview(false);
    setShowDetail(false);
    setSummoned(null);
    setSummonChoices(null);
    setArtReady(false);
    setArtFailed(false);
    summonTokenRef.current += 1;
    setName("");
    setInsertedKind(null);
    setTicketFeed(null);
    setTicketPos({ x: 0, y: 0 });
    setDialProgress(0);
  }

  const summonedRef = useRef<SummonResult | null>(null);
  summonedRef.current = summoned;
  useEffect(() => () => {
    const cur = summonedRef.current;
    if (cur && !cur.alreadyOwned) {
      flyPonun(document.querySelector<HTMLElement>(".summon-reveal-cardcol"), cardTabEl());
    }
  }, []);

  // nda-gacha-eject-fx-v1 (2026-12-31) + nda-gacha-dopa-v2
  // (2026-12-31 未來「もっとドパ。単調ではないように」):
  // ダイヤル回し切り→排出→入手。尺は伸ばさず（phase遷移は
  // 従来どおり4.2秒）、溜め（暗転・吸い込み粒子・上昇音・
  // 心拍振動）→裏返りの解放（フラッシュ・放射光・衝撃輪・
  // 重力つきバースト・紙吹雪・画面/機体の震え・重低音）を
  // レアリティで大きく差をつける。毎回seedを振り、演出
  // パターン4種（放射/渦巻き/噴水/双翼）・粒子方向/色/
  // タイミング・音程・振動を揺らして単調にしない。
  // 360度回し切る前の排出は従来どおり無し。
  const chargeStartRef = useRef(0);
  const clunkSeedRef = useRef(1);
  const prevPhaseRef = useRef(phase);
  if (phase === "charge" && prevPhaseRef.current !== "charge" && prevPhaseRef.current !== "materialize") {
    chargeStartRef.current = performance.now();
    clunkSeedRef.current = Math.floor(Math.random() * 1_000_000_000) + 1;
  }
  prevPhaseRef.current = phase;
  const ejectTier = summoned
    ? (({ normal: 0, rare: 1, sr: 2, super: 2, ultra: 3, ssr: 3, legend: 4, lr: 5 } as Record<string, number>)[summoned.card.rarity] ?? 1)
    : -1;
  // LRはSSRと同じ紫だと差が見えないので、排出演出だけ
  // ピンク紫＋虹色粒子で一段上だと分かる色にする。
  const ejectColor = summoned
    ? (summoned.card.rarity === "lr" ? "#e879f9" : (RARITY_COLOR[summoned.card.rarity] ?? "#38bdf8"))
    : "#ffd76a";
  // 裏返り（排出アニメ約58%＝2.44秒）に解放を合わせる。
  // サーバー応答が遅れてレアリティ判明が裏返り後なら即出す。
  // 遅延とseedは1回だけ固定し、再描画で巻き戻らない。
  const ejectFxRef = useRef<{ key: string; delay: number; seed: number; rarityUp: boolean } | null>(null);
  if (summoned && (phase === "charge" || phase === "materialize")) {
    const key = `${summoned.card.id}:${chargeStartRef.current}`;
    if (ejectFxRef.current?.key !== key) {
      const elapsed = chargeStartRef.current ? performance.now() - chargeStartRef.current : 2450;
      // nda-rarity-up-v1 (2026-12-31 未來指示): レアリティアップ
      // 演出は20%。R以上が対象で、最初は下のレアリティに見せて
      // （URはSR、LRはSSR、SSRはSR、SRはR、RはN）、アイコンが
      // バキバキ割れて本当のレアリティへ上がる。?debug-rarity-up
      // で確認用に必ず出す（一般表示には出ない）。
      const forceUp = (() => { try { return new URLSearchParams(window.location.search).has("debug-rarity-up"); } catch { return false; } })();
      ejectFxRef.current = {
        key,
        delay: Math.max(0, Math.min(2450, 2450 - elapsed)),
        seed: Math.floor(Math.random() * 1_000_000_000) + 1,
        rarityUp: ejectTier >= 1 && (forceUp || Math.random() < 0.2),
      };
    }
  }
  const rarityUp = !!(summoned && ejectFxRef.current?.rarityUp && ejectTier >= 1);
  // nda-rarityup-final-fixed-v1 (2027-01-01 未來指示): 演出で下位に
  // 見せても、最終表示・実レアリティは固定カード本来の値のまま。
  // summoned.card.rarity は書き換えない。割れた後のバッジは必ずこれ。
  const finalRarity = summoned?.card.rarity;
  const fakeTier = ejectTier >= 4 ? ejectTier - 2 : Math.max(0, ejectTier - 1);
  const fakeRarity = ["normal", "rare", "sr", "ultra", "legend", "lr"][fakeTier] ?? "normal";
  // 割れる前は下位レアリティの色・派手さで見せる（予兆で
  // 本当のレアリティがバレない）。割れた後は本当のtier。
  const preTier = rarityUp ? fakeTier : ejectTier;
  const preColor = rarityUp ? (RARITY_COLOR[fakeRarity] ?? "#38bdf8") : ejectColor;
  const ejectDelay = ejectFxRef.current?.delay ?? 0;
  const ejectSeed = ejectFxRef.current?.seed ?? clunkSeedRef.current;
  const ejectVariant = ejectSeed % 8; // nda-dopa-v3: 4種→8種
  // seed固定の疑似乱数: 再描画しても粒子の配置が跳ねない。
  const ejectRand = (i: number, salt = 0) => {
    let x = (ejectSeed ^ Math.imul(i + 1, 0x9e3779b1) ^ Math.imul(salt + 7, 0x85ebca6b)) >>> 0;
    x ^= x >>> 16; x = Math.imul(x, 0x7feb352d); x ^= x >>> 15;
    return (x >>> 0) / 4294967296;
  };
  const clunkRand = (i: number, salt = 0) => {
    let x = (clunkSeedRef.current ^ Math.imul(i + 1, 0x9e3779b1) ^ Math.imul(salt + 3, 0x27d4eb2f)) >>> 0;
    x ^= x >>> 16; x = Math.imul(x, 0x7feb352d); x ^= x >>> 15;
    return (x >>> 0) / 4294967296;
  };
  const ejectFlipFxForRef = useRef("");
  useEffect(() => {
    if (!summoned || (phase !== "charge" && phase !== "materialize")) return;
    const key = `${summoned.card.id}:${chargeStartRef.current}`;
    if (ejectFlipFxForRef.current === key) return;
    ejectFlipFxForRef.current = key;
    const tier = ejectTier;
    const variant = ejectVariant;
    const up = rarityUp;
    const shownTier = up ? fakeTier : tier; // nda-rarity-up-v1 割れる前は下位の音
    const timers: number[] = [];
    const vibrate = (pattern: number[]) => {
      try {
        if (window.matchMedia?.("(pointer: coarse)").matches) navigator.vibrate?.(pattern);
      } catch { /* no haptics */ }
    };
    // 溜め: SR以上は上昇音、UR/LRは心拍のような振動も
    if (shownTier >= 2) {
      timers.push(window.setTimeout(() => playEjectRiser(shownTier, variant), Math.max(0, ejectDelay - 760)));
    }
    if (shownTier >= 4) {
      timers.push(window.setTimeout(
        () => vibrate(variant % 2 ? [20, 70, 20, 70, 26] : [14, 90, 14, 90, 30]),
        Math.max(0, ejectDelay - 640),
      ));
    }
    // 解放: 重低音＋音階、LRはファンファーレも重ねる
    timers.push(window.setTimeout(() => {
      playEjectBoom(shownTier, variant);
      if (!up && tier >= 5) timers.push(window.setTimeout(() => playCoinFanfare(), 190));
      else if (!up && tier === 4) timers.push(window.setTimeout(() => playCoinTick(1.3), 150));
      const flipPatterns: number[][] = [
        [10], [16, 40, 22], [20, 40, 34], [22, 38, 22, 38, 52],
        variant % 2 ? [28, 36, 28, 36, 90] : [24, 44, 24, 44, 24, 44, 80],
        variant % 2 ? [32, 34, 32, 34, 32, 34, 130] : [26, 40, 26, 40, 26, 40, 26, 40, 110],
      ];
      vibrate(flipPatterns[Math.max(0, Math.min(5, shownTier))]);
    }, ejectDelay));
    // nda-rarity-up-v1: 下位アイコンが出て（約2.95秒）から
    // バキバキ割れて（約3.75秒）本当のレアリティがドカン。
    if (up) {
      timers.push(window.setTimeout(() => {
        playRarityCrackSe(tier, variant);
        vibrate([18, 40, 18, 40, 26, 50, 90]);
      }, ejectDelay + 1000));
    }
    return () => { timers.forEach((t) => window.clearTimeout(t)); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [summoned?.card.id, phase]);

  const accent = summoned
    ? summoned.card.rarity === "normal" || summoned.card.rarity === "rare"
      ? (ELEMENT_COLORS[summoned.card.elementId] ?? "#38bdf8")
      : summoned.card.scene.effectColor
    : "#38bdf8";

  return (
    <div className="summon-screen summon-screen--gacha-only relative">
      {/* nda-orica-contest-v1: 右のゲーム風ドット矢印。押すとタブが滑らかに変わりオリカコンテストの大きいUIが出る */}
      <button
        type="button"
        className={`orica-contest-arrow${contestOpen ? " orica-contest-arrow--open" : ""}`}
        aria-label={contestOpen ? "オリカコンテストを閉じてガチャに戻る" : "オリカコンテストを開く"}
        aria-expanded={contestOpen}
        data-nda-orica-contest="arrow-v1"
        onClick={() => { setContestOpen((v) => !v); setContestPicking(false); }}
      >
        <span className="orica-contest-arrow-dots" aria-hidden="true">
          {["#....", "##...", "###..", "####.", "#####", "####.", "###..", "##...", "#...."].map((row, y) =>
            row.split("").map((ch, x) => (
              <i key={`${x}-${y}`} className={ch === "#" ? "on" : ""} />
            )),
          )}
        </span>
      </button>
      <section
        className={`orica-contest-panel${contestOpen ? " orica-contest-panel--open" : ""}`}
        aria-hidden={!contestOpen}
        aria-label="オリカコンテスト"
        data-nda-orica-contest="panel-v1"
      >
        <div className="orica-contest-head">
          <h2 className="font-dot">オリカコンテスト</h2>
          <span className="font-dot orica-contest-badge">受付中</span>
        </div>
        {contestMsg && <p className="font-dot orica-contest-msg" role="status">{contestMsg}</p>}
        {!contestPicking && (
          <>
            <div className="orica-contest-entry">
              {contestCard ? (
                <>
                  <div className="orica-contest-entry-card"><CardTile fighter={contestCard} /></div>
                  <p className="font-dot orica-contest-entry-name">提出中「{contestCard.name}」</p>
                </>
              ) : contestEntry ? (
                <p className="font-dot orica-contest-empty">提出中「{contestEntry.name}」</p>
              ) : (
                <p className="font-dot orica-contest-empty">まだ提出してない</p>
              )}
            </div>
            <button type="button" className="font-dot orica-contest-submit" onClick={() => { setContestPicking(true); setContestMsg(null); }}>
              {contestEntry ? "提出カードを変える" : "自分のカードを提出する"}
            </button>
            {contestEntry && (
              <button type="button" className="font-dot orica-contest-withdraw" onClick={withdrawContestCard}>提出を取り消す</button>
            )}
          </>
        )}
        {contestPicking && (
          <>
            <p className="font-dot orica-contest-pick-label">提出するオリジナルカードをタップ</p>
            <div className="orica-contest-grid">
              {contestCards.map((c) => (
                <button key={c.id} type="button" className="orica-contest-pick" aria-label={`${c.name}をオリカコンテストに提出する`} onClick={() => submitContestCard(c)}>
                  <CardTile fighter={c} artPriority="low" />
                </button>
              ))}
              {contestCards.length === 0 && (
                <p className="font-dot orica-contest-empty">提出できるオリジナルカードがない</p>
              )}
            </div>
            <button type="button" className="font-dot orica-contest-withdraw" onClick={() => setContestPicking(false)}>やめる</button>
          </>
        )}
      </section>
      {/* nda-gacha-generating-lock-v1: 生成中はキャンセル以外
          触っても反応しない透明の全画面ブロッカー。 */}
      {(phase === "charge" || phase === "materialize") && (
        <div className="gacha-generating-blocker" aria-hidden="true" />
      )}
      {/* nda-futon-cutin-v1: 布団ちゃん専用カットイン。全行
          流れ終わる (or スキップ) と通常のカード入手表示へ。
          nda-saitama-cutin-v1: サイタマ専用カットインも同じ。 */}
      {phase === "cutin" && summoned && isFutonCard(summoned.card) && (
        <FutonCutin onDone={() => setPhase("revealed")} />
      )}
      {phase === "cutin" && summoned && isSaitamaCard(summoned.card) && (
        <SaitamaCutin onDone={() => setPhase("revealed")} />
      )}
      {phase === "cutin" && summoned && isGojoCard(summoned.card) && (
        <GojoCutin onDone={() => setPhase("revealed")} />
      )}
      {phase === "cutin" && summoned && isTojiCard(summoned.card) && (
        <TojiCutin onDone={() => setPhase("revealed")} />
      )}
      {/* nda-quote-cutin-v1: 名言・決め台詞カットイン（既存専用4件以外）。
          短い暗転+金文字1文字送り、0.9秒以降タップスキップ、合計2〜3秒。 */}
      {phase === "cutin" && summoned && !isFutonCard(summoned.card) && !isSaitamaCard(summoned.card)
        && !isGojoCard(summoned.card) && !isTojiCard(summoned.card) && (() => {
          const line = quoteCutinLine(summoned.card);
          if (!line) return null;
          const endMs = Math.min(1900, Math.max(1100, 650 + Array.from(line).length * 75));
          return (
            <GachaLineCutin
              lines={[{ text: line, startMs: 0, endMs }]}
              totalMs={endMs + 900}
              label={`${summoned.card.name}のカットイン。タップでスキップ`}
              onDone={() => setPhase("revealed")}
            />
          );
        })()}
      {/* nda-gacha-xshare-popup-v1: 右下ポップアップ。ドパ感で
          「共有してみようか」となる見た目にする。 */}
      {xSharePopup && phase === "idle" && !insertedKind && !ticketFeed && (
        <div className="gacha-xshare-popup" role="dialog" aria-label="ガチャチケット100枚ゲット。Xに共有">
          <span className="gacha-xshare-rays" aria-hidden="true" />
          <span className="gacha-xshare-sparks" aria-hidden="true"><i /><i /><i /><i /><i /><i /></span>
          <button type="button" className="gacha-xshare-close" aria-label="閉じる" onClick={closeXSharePopup}>×</button>
          <img src={gachaTicketArt} alt="" aria-hidden="true" draggable={false} className="gacha-xshare-ticket" />
          <p className="gacha-xshare-title font-dot">ガチャチケット<br /><b>100枚ゲット！</b></p>
          <p className="gacha-xshare-sub font-dot">毎日ログインでもらえる！</p>
          <button type="button" className="gacha-xshare-btn font-dot" onClick={shareTicketsOnX}>
            <span className="gacha-xshare-x" aria-hidden="true">𝕏</span> Xに共有
          </button>
        </div>
      )}
      {/* Exciting summon backdrop: rotating rays, twinkling
          dot stars, spotlight cones and a glowing floor ring
          behind everything (pure decoration). */}

      {!(phase === "revealed" && summoned) && (
      <div className="summon-stage relative flex flex-col items-center">
        {/* nda-gacha-top-icons-v1 (2026-12-29 未來指示「ガチャの上部
            UIだがそういう事じゃない。あいことばとかそういうの」):
            黒帯ではなく、バトル画面と同じメール・あいことば・
            カバン・ミッション・フレンド・設定のアイコン列を右上に。 */}
        {!!topIcons?.length && (
          <div className="flex w-full shrink-0 items-center justify-end gap-1.5 px-2 pb-1 pt-2.5" aria-label="メール・あいことば・カバン・ミッション・フレンド・設定">
            {topIcons.map((b) => (
              <button key={b.label} type="button"
                aria-label={b.badge ? `${b.label}（未読・未受取 ${b.badge}件）` : b.label}
                onClick={b.go} className="rivals-top-icon relative">
                <img src={b.art} alt="" aria-hidden="true" draggable={false} />
                {!!b.badge && (
                  <span aria-hidden="true" className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[11px] font-bold text-white" style={{ background: "#e60033", boxShadow: "0 0 8px rgba(230,0,51,0.7)" }}>{b.badge}</span>
                )}
              </button>
            ))}
          </div>
        )}
        {summonChoices && (
          <div className="absolute inset-x-0 top-12 z-30 flex flex-col items-center gap-2">
            <p
              className="font-dot rounded-full px-4 py-1 text-[14px] text-[#5a3d05]"
              style={{ background: "linear-gradient(180deg,#fffaf0,#f7ead0)", border: "2px solid #a87b14", boxShadow: "0 3px 0 #6e4f08, 0 10px 20px rgba(74,48,8,.38)" }}
            >
              {summonChoices.candidates.length >= 2 ? `同じ名前のカードが${summonChoices.candidates.length}つあるよ。` : ""}どの「<SkillRubyName name={summonChoices.name} cardName />」をガチャする？
            </p>
            {/* nda-candidate-onerow-v1: 候補とオリジナル生成を同じ一行に並べる。
                以前はオリジナルが候補の下に単独で出て、画面外・見落としで
                「モンスターのオリカが出てこない」状態になっていた。 */}
            <div className="grid w-full items-start gap-2 px-2 pt-1" style={{ gridTemplateColumns: `repeat(${summonChoices.candidates.length + 1}, minmax(0, 1fr))` }}>
              {summonChoices.candidates.map((c, i) => (
                <button
                  key={c.name}
                  type="button"
                  // nda-gacha-no-enter-v1: Enterで候補確定しない
                  onKeyDown={(e) => {
                    if (e.key === "Enter") e.preventDefault();
                    // nda-surume-deep-v4: 数字キーで候補、Escでやめる
                    else if (e.key === "Escape") { e.preventDefault(); setSummonChoices(null); emitTut("candidate-cancel"); }
                    else if (/^[1-9]$/.test(e.key)) { const c2 = summonChoices.candidates[Number(e.key) - 1]; if (c2) { e.preventDefault(); pickCandidate(c2.name, c2.ownedByOther); } }
                  }}
                  onClick={() => pickCandidate(c.name, c.ownedByOther)}
                  aria-label={c.ownedByOther ? `${c.work}の${c.name}は既に他のプレイヤーが所持している` : `${c.work}の${c.name}をガチャする`}
                  className="nda-candidate-frame font-dot text-[16px] font-bold text-[#4a3200]"
                  style={{
                    // nda-candidate-frame-v1: 生成枠をそのまま敷く。
                    // 中央の羊皮紙は不透明、外側だけ透過済み。
                    backgroundImage: `url(${candidateFrameArt})`,
                    backgroundSize: "100% 100%",
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "center",
                    border: "none",
                    boxShadow: "none",
                    filter: c.ownedByOther ? "brightness(0.42) saturate(0.55) drop-shadow(0 10px 18px rgba(74,48,8,.42))" : "drop-shadow(0 10px 18px rgba(74,48,8,.42))", // nda-world-unique-owner-v1 他所持は暗く
                    width: "100%",
                    minHeight: "88px",
                    padding: "14px 8px 12px",
                    animation: `floaty 2.8s ease-in-out ${i * 0.5}s infinite`,
                  }}
                >
                  <span className="block text-[12px] font-bold text-[#7a5a10]">{i + 1}. {c.work}</span>
                  <span className="mt-0.5 block pt-0.5 text-[17px] font-black leading-normal"><SkillRubyName name={c.name} cardName /></span>
                </button>
              ))}
            {/* nda-world-unique-owner-v1: 候補選択には必ず
                「オリジナルカードを生成」も同じ一行に出す。 */}
            <button
              type="button"
              onClick={pickOriginalCandidate}
              aria-label={summonChoices.originalOwnedByOther ? `オリジナルの${summonChoices.name}は既に他のプレイヤーが所持している` : `${summonChoices.name}のオリジナルカードを生成する`}
              className="nda-candidate-frame font-dot text-[16px] font-bold text-[#4a3200]"
              style={{
                backgroundImage: `url(${candidateFrameArt})`,
                backgroundSize: "100% 100%",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "center",
                border: "none",
                boxShadow: "none",
                filter: summonChoices.originalOwnedByOther ? "brightness(0.42) saturate(0.55) drop-shadow(0 10px 18px rgba(74,48,8,.42))" : "drop-shadow(0 10px 18px rgba(74,48,8,.42))",
                width: "100%",
                minHeight: "88px",
                padding: "14px 8px 12px",
              }}
            >
              <span className="block text-[12px] font-bold text-[#7a5a10]">オリジナル</span>
              <span className="mt-0.5 block pt-0.5 text-[15px] font-black leading-normal">オリジナルカードを生成</span>
            </button>
            </div>
            {churiaOwnedMsg && (
              <div className="font-dot flex w-[min(340px,92vw)] items-center gap-3 rounded-2xl px-4 py-3 text-left" role="status" aria-label="チュリアの表示"
                style={{ background: "linear-gradient(180deg,rgba(255,255,255,.96),rgba(219,234,254,.94))", border: "2.5px solid #7c3aed", boxShadow: "0 6px 0 rgba(76,29,149,.45), 0 14px 28px rgba(30,10,60,.35)" }}>
                <img src={churiaFaceWorry} alt="" aria-hidden="true" draggable={false} style={{ width: 52, height: 52, objectFit: "contain", flex: "none" }} />
                <span>
                  <span className="block text-[13px] font-black" style={{ color: "#7c3aed" }}>チュリア</span>
                  <span className="block text-[14px] font-bold leading-snug text-[#2b1a4a]">既に他のプレイヤーが所持しているみたいネ。</span>
                </span>
              </div>
            )}
            <button
              type="button"
              data-nda-tut="candidate-cancel"
              onClick={() => { setSummonChoices(null); emitTut("candidate-cancel"); }}
              className="font-dot mt-1 rounded-full px-4 py-1 text-[12px] text-[#5a3d05]"
              style={{ background: "linear-gradient(180deg,#fffaf0,#f7ead0)", border: "2px solid #a87b14", boxShadow: "0 2.5px 0 #6e4f08" }}
            >
              やめる
            </button>
          </div>
        )}
        {/* Magic card gacha in a town electronics shop
            (player request 2026-12-17): no summoning
            circle — the typed name is poured into the
            gacha and pulled, with a long dedicated
            cinema: name orb into the slot, dial glow,
            white flash, rainbow comet, light pillar,
            silhouette card, tornado sparkles, gold rays
            and the rarity plate. */}
        <div
          className={`gacha-stage gacha-stage--castle-town gacha-stage--${phase}${phase === "idle" && mode === "name" && name.trim() ? " gacha-stage--ready" : ""}`}
          data-eject-tier={preTier >= 0 ? preTier : undefined}
          data-rarity-up={rarityUp ? "1" : undefined}
          data-eject-variant={preTier >= 0 ? ejectVariant : undefined}
          style={{ ["--gacha-accent" as string]: accent, ["--eject-rc" as string]: preColor, ["--eject-delay" as string]: `${ejectDelay}ms`, ["--nda-stage-freeze-h" as string]: stageFreezeH ? `${stageFreezeH}px` : undefined, ...(stageFreezeH > 0 && (ticketFeed || insertedKind) ? { height: stageFreezeH, flex: "none" } : {}) } as CSSProperties}
        >
          <img src={castleTownBg} alt="" aria-hidden="true" className="gacha-stage-bg gacha-stage-bg--castle-town" draggable={false} />
          <div className="gacha-light-shaft" aria-hidden="true" />
          <div className="gacha-motes" aria-hidden="true">
            {[[12,72,0],[20,38,1.4],[28,84,2.6],[36,22,.8],[44,66,3.4],[56,30,1.9],[63,78,.4],[70,44,2.9],[78,88,1.1],[85,26,3.8],[90,60,2.2],[16,54,4.4],[50,14,5.1],[82,70,4.8]].map(([left,top,delay],i)=>(
              <span key={i} style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${delay}s` }} />
            ))}
          </div>
          <div className="gacha-floor-shadow" aria-hidden="true" />
          {/* Two-tier machine (2026-12-17): upper tier =
              monster, lower tier = item. Drop the platinum
              ticket on a tier to pull that gacha. The QR
              reader is a switch on the machine itself. */}
          <div ref={machineArtRef} className={`gacha-2tier gacha-2tier--art gacha-2tier--tap-heavy${phase !== "idle" ? " gacha-2tier--busy" : ""}`} data-sfx="nda-gacha-tap-instant-v1" onPointerDown={tapGachaMachine}>
            <img src={gachaSkinYuumonActive() ? gachaSkinYuumon : gachaSkinOzoraActive() ? gachaSkinOzora : gachaSkinYumehyouActive() ? gachaSkinYumehyou : magicGacha2Tier} alt="魔法のカードガチャ" className="gacha-machine-art" draggable={false} data-nda-gacha-skin="yuumon-v1" />
            <div
              ref={tierMonsterRef}
              className={`gacha-dropzone gacha-dropzone--monster${ticketDrag.target === "monster" ? " gacha-dropzone--drop" : ""}`}
              aria-label="モンスターガチャ（上の段）"
              onClick={() => { if (!insertedKind && name.trim()) insertTicket("monster"); }}
            >
              <span className="gacha-tier-label gacha-tier-label--monster font-dot">モンスター</span>
            </div>
            <div
              ref={tierItemRef}
              className={`gacha-dropzone gacha-dropzone--item${ticketDrag.target === "item" ? " gacha-dropzone--drop" : ""}`}
              aria-label="SPガチャ（下の段）"
              onClick={() => { if (!insertedKind && name.trim()) insertTicket("item"); }}
            >
              <span className="gacha-tier-label gacha-tier-label--item font-dot">SP</span>
            </div>
            <span
              className={`gacha-tier-dial gacha-dial-hotspot gacha-dial-hotspot--monster${insertedKind === "monster" ? " gacha-tier-dial--ready" : ""}`}
              role="button"
              aria-label="モンスターガチャのダイヤルを円を描いて時計回りに回す"
              style={{ transform: "translate(-50%, -50%)" }}
              onPointerDown={dialStart("monster")}
              onPointerMove={dialMove}
              onPointerUp={dialEnd}
              onPointerCancel={dialCancel}
            ></span>
            <span
              className={`gacha-tier-dial gacha-dial-hotspot gacha-dial-hotspot--item${insertedKind === "item" ? " gacha-tier-dial--ready" : ""}`}
              role="button"
              aria-label="SPガチャのダイヤルを円を描いて時計回りに回す"
              style={{ transform: "translate(-50%, -50%)" }}
              onPointerDown={dialStart("item")}
              onPointerMove={dialMove}
              onPointerUp={dialEnd}
              onPointerCancel={dialCancel}
            ></span>
            <button
              type="button"
              className={`gacha-qr-switch${mode === "code" ? " gacha-qr-switch--on" : ""}`}
              aria-pressed={mode === "code"}
              aria-label="QRコードを読み取って友達のカードをもらう"
              disabled={phase !== "idle"}
              onClick={() => setMode(mode === "code" ? "name" : "code")}
            >
              <span className="gacha-qr-switch-track" aria-hidden="true"><i /></span>
              <span className="gacha-qr-switch-label font-dot" title="友達のカードのQRコードを読み取ると、そのカードがもらえるよ（持っているカードはもらえないよ）">QRでもらう</span>
            </button>
          </div>
          {(phase === "charge" || phase === "materialize") && (
            <div className="gacha-cinema nda-eject-cinema" aria-hidden="true" data-eject-tier={preTier >= 0 ? preTier : undefined} data-rarity-up={rarityUp ? "1" : undefined} data-eject-variant={preTier >= 0 ? ejectVariant : undefined}>
              {/* nda-eject-v1 (2026-12-19): ダイヤル後の旧演出は全廃。
                  機体が震える→下の口(排出口)からカードがせり上がる
                  →中央へ浮いて裏返る→レアリティ表示、だけの一本道。
                  nda-gacha-eject-fx-v1: レアリティ色の予兆→裏返りの
                  衝撃輪・星バースト。nda-gacha-dopa-v2: 溜め（暗転・
                  吸い込み・上昇音）→解放（放射光・重力バースト・
                  紙吹雪・画面震え・重低音）をレアリティで大きく
                  差をつけ、seedで毎回パターン/方向/色/間隔を変える。
                  尺は従来どおり4.2秒。 */}
              <span className="nda-eject-veil" aria-hidden="true" />
              <span className="nda-eject-tray-glow" aria-hidden="true" />
              {/* ダイヤル回し切りの「ガコン」を排出口の輪と火花でつなぐ（火花は毎回ランダム） */}
              <span className="nda-eject-clunk" aria-hidden="true" />
              <span className="nda-eject-clunk nda-eject-clunk--2" aria-hidden="true" />
              {Array.from({ length: 14 }, (_, i) => (
                <span key={`clunk-spark-${i}`} className="nda-eject-clunk-spark" aria-hidden="true"
                  style={{ left: `${34 + clunkRand(i, 1) * 32}%`, width: 5 + clunkRand(i, 2) * 6, height: 5 + clunkRand(i, 2) * 6, animationDelay: `${0.05 + clunkRand(i, 3) * 0.34}s`, ["--cx" as string]: `${Math.round((clunkRand(i, 4) - 0.5) * 150)}px`, ["--cy" as string]: `${Math.round(-110 - clunkRand(i, 5) * 110)}px` } as CSSProperties} />
              ))}
              {summoned && preTier >= 0 && (
                <>
                  {/* 溜め: 裏返り直前に暗くなって、解放で一気に明るくなる */}
                  {preTier >= 2 && (
                    <span className="nda-eject-dim" aria-hidden="true"
                      style={{ animationDelay: `${Math.max(0, ejectDelay - 420)}ms`, ["--dim-o" as string]: String(0.24 + preTier * 0.1) } as CSSProperties} />
                  )}
                  <span className="nda-eject-aura" aria-hidden="true"
                    style={{ background: `radial-gradient(circle, #ffffff 0%, ${preColor}cc 34%, ${preColor}55 58%, transparent 72%)`, animationDelay: `${Math.max(0, ejectDelay - (preTier >= 3 ? 1450 : 1150))}ms`, ["--eject-aura-o" as string]: String(0.2 + preTier * 0.16) } as CSSProperties} />
                  {/* 解放の放射光: 回転方向・速さ・色が毎回変わる（LRは虹） */}
                  {preTier >= 2 && (
                    <span className="nda-eject-rays2" aria-hidden="true"
                      style={{
                        background: preTier >= 5
                          ? "repeating-conic-gradient(from 0deg, rgba(255,95,162,.55) 0deg 6deg, rgba(255,215,106,.55) 6deg 12deg, rgba(94,234,212,.5) 12deg 18deg, rgba(147,197,253,.5) 18deg 24deg, transparent 24deg 34deg)"
                          : `repeating-conic-gradient(from 0deg, ${preColor}99 0deg 7deg, rgba(255,255,255,.65) 7deg 11deg, transparent 11deg 21deg)`,
                        width: `min(${62 + preTier * 8}vw, 640px)`,
                        animationDelay: `${Math.max(0, ejectDelay - 120)}ms`,
                        animationDuration: `${(1.7 + ejectRand(3, 9) * 0.9).toFixed(2)}s`,
                        animationDirection: ejectVariant % 2 ? "reverse" : "normal",
                        ["--rays-o" as string]: String(0.4 + preTier * 0.11),
                      } as CSSProperties} />
                  )}
                  {/* 光柱: variantで一本/二本が変わる */}
                  {preTier >= 2 && (ejectVariant % 4 === 3 ? [28, 50, 72] : ejectVariant % 2 === 1 ? [36, 64] : [50]).map((x, i) => (
                    <span key={`pillar-${i}`} className="nda-eject-pillar" aria-hidden="true"
                      style={{ left: `${x}%`, background: `linear-gradient(180deg, transparent 0%, ${preColor}66 30%, #ffffffd9 72%, #ffffff 100%)`, width: `${(ejectVariant % 4 === 3 ? 11 : ejectVariant % 2 === 1 ? 15 : 30) + preTier * 8}%`, animationDelay: `${Math.max(0, ejectDelay - 700) + i * 90}ms` }} />
                  ))}
                  {preTier >= 2 && Array.from({ length: preTier * 6 }, (_, i) => {
                    const size = 3 + ejectRand(i, 11) * 8;
                    return (
                      <span key={`rise-${i}`} className="nda-eject-rise" aria-hidden="true"
                        style={{ left: `${24 + ejectRand(i, 12) * 52}%`, width: size, height: ejectVariant === 2 ? size * 2.6 : size, background: ejectRand(i, 13) < 0.3 ? "#ffffff" : preColor, animationDelay: `${Math.max(0, ejectDelay - 1150) + ejectRand(i, 14) * 720}ms`, ["--rx" as string]: `${Math.round((ejectRand(i, 15) - 0.5) * 110)}px` } as CSSProperties} />
                    );
                  })}
                  {/* 溜めの吸い込み: 周りからカードへ粒子が集まってから解放する */}
                  {preTier >= 1 && Array.from({ length: 5 + preTier * 4 }, (_, i) => {
                    const angle = ejectRand(i, 21) * Math.PI * 2;
                    const dist = 150 + ejectRand(i, 22) * 150;
                    const size = 4 + ejectRand(i, 23) * 7;
                    return (
                      <span key={`converge-${i}`} className="nda-eject-converge" aria-hidden="true"
                        style={{ width: size, height: size, background: ejectRand(i, 24) < 0.35 ? "#ffffff" : preColor, filter: `drop-shadow(0 0 8px ${preColor})`, animationDelay: `${Math.max(0, ejectDelay - 820) + ejectRand(i, 25) * 300}ms`, ["--sx" as string]: `${Math.round(Math.cos(angle) * dist)}px`, ["--sy" as string]: `${Math.round(Math.sin(angle) * dist * 0.82)}px` } as CSSProperties} />
                    );
                  })}
                  {Array.from({ length: [1, 2, 3, 4, 5, 6][preTier] }, (_, i) => (
                    <span key={`ring-${i}`} className={`nda-eject-ring${(i + ejectVariant) % 2 ? " nda-eject-ring--ellipse" : ""}`} aria-hidden="true"
                      style={{ border: `${2 + preTier * 1.3}px solid ${i % 2 ? "#ffffff" : preColor}`, boxShadow: `0 0 ${16 + preTier * 10}px ${preColor}, inset 0 0 24px ${preColor}77`, animationDelay: `${ejectDelay + i * (88 + ejectVariant * 20)}ms` }} />
                  ))}
                  {/* 解放バースト: 4パターン（放射/渦巻き/噴水/双翼）×形4種×重力落下 */}
                  {Array.from({ length: 8 + preTier * 7 }, (_, i) => {
                    const count = 8 + preTier * 7;
                    const jitter = ejectRand(i, 31);
                    let dx = 0;
                    let dy = 0;
                    if (ejectVariant === 2) {
                      const angle = (-90 + (jitter - 0.5) * 175) * (Math.PI / 180);
                      const dist = 130 + preTier * 26 + ejectRand(i, 32) * 170;
                      dx = Math.cos(angle) * dist;
                      dy = Math.sin(angle) * dist;
                    } else if (ejectVariant === 3) {
                      const side = i % 2 ? 1 : -1;
                      dx = side * (85 + preTier * 20 + ejectRand(i, 32) * 200);
                      dy = -ejectRand(i, 33) * 210 + 45;
                    } else if (ejectVariant === 4) {
                      // 渦巻き外向き: 螺旋に広がる
                      const angle = (i / count) * Math.PI * 4.2 + jitter * 0.4;
                      const dist = 60 + (i / count) * (150 + preTier * 34);
                      dx = Math.cos(angle) * dist; dy = Math.sin(angle) * dist * 0.9;
                    } else if (ejectVariant === 5) {
                      // クロス: X字の2本線に沿って飛ぶ
                      const t = (i / count - 0.5) * 2;
                      const diag = i % 2 ? 1 : -1;
                      dx = t * (170 + preTier * 30); dy = diag * t * (130 + preTier * 22) + (jitter - 0.5) * 36;
                    } else if (ejectVariant === 6) {
                      // 流星雨: 上から斜めに降り注ぐ
                      dx = (jitter - 0.5) * 340 - 70;
                      dy = 120 + ejectRand(i, 32) * 190;
                    } else if (ejectVariant === 7) {
                      // 双螺旋: 2本の螺旋が絡んで広がる
                      const side = i % 2 ? 1 : -1;
                      const angle = (i / count) * Math.PI * 3 + side * Math.PI;
                      const dist = 80 + preTier * 24 + ejectRand(i, 32) * 120;
                      dx = Math.cos(angle) * dist; dy = Math.sin(angle) * dist * 1.05 - 30;
                    } else {
                      const angle = (i / count) * Math.PI * 2 + (jitter - 0.5) * 0.55 + (ejectVariant === 1 ? 0.65 : 0);
                      const dist = 95 + preTier * 26 + ejectRand(i, 32) * 130;
                      dx = Math.cos(angle) * dist;
                      dy = Math.sin(angle) * dist * 1.12;
                    }
                    const size = 8 + ejectRand(i, 34) * 14 + preTier * 2.2;
                    const shape = Math.floor(ejectRand(i, 35) * 4);
                    return (
                      <span key={`burst-${i}`} className={`nda-eject-burst nda-eject-burst--s${shape}`} aria-hidden="true"
                        style={{ width: shape === 3 ? size * 2.3 : size, height: shape === 3 ? Math.max(4, size * 0.42) : size, background: preTier >= 4 ? `hsl(${Math.floor(ejectRand(i, 36) * 360)} 95% 72%)` : [preColor, "#ffd76a", "#ffffff", "#f49ac1", "#7dd3fc"][Math.floor(ejectRand(i, 36) * 5)], filter: `drop-shadow(0 0 ${6 + preTier * 2}px ${preColor})`, animationDelay: `${ejectDelay + ejectRand(i, 37) * 95}ms`, ["--dx" as string]: `${Math.round(dx)}px`, ["--dy" as string]: `${Math.round(dy)}px`, ["--fall" as string]: `${Math.round(55 + ejectRand(i, 38) * 150)}px`, ["--rot" as string]: `${Math.round(140 + ejectRand(i, 39) * 380)}deg` } as CSSProperties} />
                    );
                  })}
                  {preTier >= 3 && (
                    <span className="nda-eject-flash2" aria-hidden="true"
                      style={{ background: `radial-gradient(circle at 50% 42%, #ffffff 0%, ${preColor}99 38%, transparent 70%)`, animationDelay: `${ejectDelay + 160}ms` }} />
                  )}
                  {preTier >= 5 && (
                    <span className="nda-eject-flash2 nda-eject-flash3" aria-hidden="true"
                      style={{ background: "radial-gradient(circle at 50% 42%, #ffffff 0%, rgba(255,95,162,.55) 30%, rgba(94,234,212,.45) 52%, transparent 74%)", animationDelay: `${ejectDelay + 360}ms` }} />
                  )}
                  {/* nda-dopa-v3: 斜め斬撃ストリーク（SR以上・向きは毎回変わる） */}
                  {preTier >= 2 && Array.from({ length: 3 + preTier * 2 }, (_, i) => (
                    <span key={`slash-${i}`} className="nda-eject-slash" aria-hidden="true"
                      style={{ top: `${8 + ejectRand(i, 91) * 70}%`, background: `linear-gradient(90deg, transparent, ${i % 3 === 0 ? "#ffffff" : preColor}, transparent)`, animationDelay: `${ejectDelay + ejectRand(i, 92) * 320}ms`, ["--slash-dir" as string]: ejectVariant % 2 ? "-1" : "1", ["--slash-rot" as string]: `${Math.round(-24 + ejectRand(i, 93) * 20)}deg` } as CSSProperties} />
                  ))}
                  {/* nda-dopa-v3: 両上隅からの星シャワー（SSR以上） */}
                  {preTier >= 3 && Array.from({ length: 10 + preTier * 5 }, (_, i) => {
                    const side = i % 2 ? 1 : -1;
                    const size = 7 + ejectRand(i, 94) * 13;
                    return (
                      <span key={`starshower-${i}`} className="nda-eject-starshower" aria-hidden="true"
                        style={{ left: side < 0 ? "2%" : "98%", width: size, height: size, background: preTier >= 4 ? `hsl(${Math.floor(ejectRand(i, 95) * 360)} 95% 72%)` : [preColor, "#ffd76a", "#ffffff"][i % 3], filter: `drop-shadow(0 0 8px ${preColor})`, animationDelay: `${ejectDelay + 60 + ejectRand(i, 96) * 420}ms`, ["--dx" as string]: `${Math.round(side * -(90 + ejectRand(i, 97) * 240))}px`, ["--dy" as string]: `${Math.round(190 + ejectRand(i, 98) * 280)}px`, ["--rot" as string]: `${Math.round(220 + ejectRand(i, 99) * 460)}deg` } as CSSProperties} />
                    );
                  })}
                  {/* nda-dopa-v3: UR/LRだけ虹色ハローが二重に広がる */}
                  {preTier >= 4 && [0, 1].map((i) => (
                    <span key={`halo-${i}`} className="nda-eject-halo" aria-hidden="true"
                      style={{ animationDelay: `${ejectDelay + 90 + i * 240}ms` }} />
                  ))}
                  {/* UR/LRは紙吹雪が降ってくる */}
                  {preTier >= 4 && Array.from({ length: 20 + (preTier - 4) * 16 }, (_, i) => (
                    <span key={`confetti-${i}`} className="nda-eject-confetti" aria-hidden="true"
                      style={{ left: `${ejectRand(i, 41) * 100}%`, width: 6 + ejectRand(i, 42) * 7, height: 9 + ejectRand(i, 43) * 10, background: `hsl(${Math.floor(ejectRand(i, 44) * 360)} 92% 68%)`, animationDelay: `${ejectDelay + 110 + ejectRand(i, 45) * 560}ms`, animationDuration: `${(1.25 + ejectRand(i, 46) * 0.85).toFixed(2)}s`, ["--sway" as string]: `${Math.round((ejectRand(i, 47) - 0.5) * 170)}px`, ["--spin" as string]: `${Math.round(360 + ejectRand(i, 48) * 720)}deg` } as CSSProperties} />
                  ))}
                </>
              )}
              <span className="nda-eject-card font-dot" aria-hidden="true"><i>？</i></span>
              <span className="nda-eject-flash" aria-hidden="true"
                style={preTier >= 0 ? { animationDelay: `${ejectDelay + 70}ms`, ["--flash-o" as string]: String(0.3 + preTier * 0.13) } as CSSProperties : undefined} />
              {[0,1,2,3,4,5,6,7].map((i) => (
                <span key={i} className="nda-eject-spark" aria-hidden="true" style={{ ["--i" as string]: i } as CSSProperties} />
              ))}
              {summoned && rarityUp && (
                <>
                  {/* nda-rarity-up-v1: 割れた瞬間の本当のレアリティ色バースト */}
                  <span className="nda-rarityup-flash" aria-hidden="true"
                    style={{ background: `radial-gradient(circle at 50% 62%, #ffffff 0%, ${ejectColor}cc 34%, transparent 70%)` }} />
                  <span className="nda-rarityup-rays" aria-hidden="true"
                    style={{ background: ejectTier >= 5
                      ? "repeating-conic-gradient(from 0deg, rgba(255,95,162,.6) 0deg 6deg, rgba(255,215,106,.6) 6deg 12deg, rgba(94,234,212,.55) 12deg 18deg, rgba(147,197,253,.55) 18deg 24deg, transparent 24deg 34deg)"
                      : `repeating-conic-gradient(from 0deg, ${ejectColor}b3 0deg 7deg, rgba(255,255,255,.75) 7deg 11deg, transparent 11deg 21deg)` }} />
                  {Array.from({ length: 3 + ejectTier }, (_, i) => (
                    <span key={`up-ring-${i}`} className="nda-rarityup-ring" aria-hidden="true"
                      style={{ border: `${3 + ejectTier}px solid ${i % 2 ? "#ffffff" : ejectColor}`, boxShadow: `0 0 ${22 + ejectTier * 10}px ${ejectColor}, inset 0 0 26px ${ejectColor}88`, animationDelay: `${3.72 + i * 0.11}s` }} />
                  ))}
                  {Array.from({ length: 18 + ejectTier * 8 }, (_, i) => {
                    const angle = ejectRand(i, 61) * Math.PI * 2;
                    const dist = 120 + ejectTier * 30 + ejectRand(i, 62) * 170;
                    const size = 8 + ejectRand(i, 63) * 15;
                    return (
                      <span key={`up-burst-${i}`} className="nda-rarityup-burst" aria-hidden="true"
                        style={{ width: size, height: size, background: ejectTier >= 4 ? `hsl(${Math.floor(ejectRand(i, 64) * 360)} 95% 72%)` : [ejectColor, "#ffd76a", "#ffffff"][i % 3], filter: `drop-shadow(0 0 9px ${ejectColor})`, animationDelay: `${3.72 + ejectRand(i, 65) * 0.09}s`, ["--dx" as string]: `${Math.round(Math.cos(angle) * dist)}px`, ["--dy" as string]: `${Math.round(Math.sin(angle) * dist * 0.85)}px`, ["--rot" as string]: `${Math.round(180 + ejectRand(i, 66) * 420)}deg` } as CSSProperties} />
                    );
                  })}
                  {Array.from({ length: 24 }, (_, i) => (
                    <span key={`up-confetti-${i}`} className="nda-rarityup-confetti" aria-hidden="true"
                      style={{ left: `${ejectRand(i, 71) * 100}%`, width: 6 + ejectRand(i, 72) * 7, height: 9 + ejectRand(i, 73) * 10, background: `hsl(${Math.floor(ejectRand(i, 74) * 360)} 92% 68%)`, animationDelay: `${3.78 + ejectRand(i, 75) * 0.4}s`, ["--sway" as string]: `${Math.round((ejectRand(i, 76) - 0.5) * 170)}px`, ["--spin" as string]: `${Math.round(360 + ejectRand(i, 77) * 720)}deg` } as CSSProperties} />
                  ))}
                </>
              )}
              {summoned && !rarityUp && (
                <span className="nda-eject-rarity" aria-hidden="true" style={{ filter: `drop-shadow(0 0 ${8 + ejectTier * 8}px ${ejectColor})` }}>
                  <RarityBadgeImg rarity={summoned.card.rarity} size={50 + ejectTier * 11} style={{ display: "block", margin: "0 auto" }} />{/* nda-gacha-wait-plate-v1 ダイヤ型バッジは小さく全表示・見切れなし */}
                </span>
              )}
              {summoned && rarityUp && (
                <span className="nda-rarityup" aria-hidden="true" role="img" aria-label={`レアリティアップ！${RARITY_LABEL[finalRarity ?? summoned.card.rarity] ?? ""}`} data-nda-rarityup-final={finalRarity}>
                  <span className="nda-rarityup-fake" style={{ filter: `drop-shadow(0 0 ${8 + fakeTier * 8}px ${preColor})` }}>
                    <RarityBadgeImg rarity={fakeRarity} size={50 + fakeTier * 11} style={{ display: "block", margin: "0 auto" }} />
                    <svg className="nda-rarityup-cracks" viewBox="0 0 100 100" aria-hidden="true">
                      <path d="M50 4 L44 30 L58 44 L46 62 L54 96" />
                      <path d="M6 38 L34 46 L46 62 L78 58 L96 72" />
                      <path d="M92 18 L66 36 L58 44 L70 70" />
                      <path d="M14 84 L40 68 L46 62 L30 40" />
                    </svg>
                  </span>
                  {Array.from({ length: 12 }, (_, i) => {
                    const angle = (i / 12) * Math.PI * 2 + ejectRand(i, 81) * 0.5;
                    const dist = 90 + ejectRand(i, 82) * 110;
                    return (
                      <span key={`shard-${i}`} className="nda-rarityup-shard" aria-hidden="true"
                        style={{ background: i % 3 === 0 ? "#ffffff" : preColor, animationDelay: `${3.7 + ejectRand(i, 83) * 0.06}s`, ["--dx" as string]: `${Math.round(Math.cos(angle) * dist)}px`, ["--dy" as string]: `${Math.round(Math.sin(angle) * dist * 0.8)}px`, ["--rot" as string]: `${Math.round(160 + ejectRand(i, 84) * 480)}deg` } as CSSProperties} />
                    );
                  })}
                  <span className="nda-rarityup-real" style={{ filter: `drop-shadow(0 0 ${14 + ejectTier * 10}px ${ejectColor})` }}>
                    <RarityBadgeImg rarity={finalRarity ?? summoned.card.rarity} size={58 + ejectTier * 12} style={{ display: "block", margin: "0 auto" }} />
                  </span>
                  <DopaBanner kind="rarity-up" className="nda-rarityup-banner" />
                </span>
              )}
            </div>
          )}
          {(phase === "charge" || phase === "materialize") && summoned && !artReady && !artFailed && (
            // nda-gacha-wait-plate-v1 (2026-12-29 未來指示
            // 「カード生成中のところがAIすぎる、特にダイヤの
            // ところ。あと見切れてる」): 黒ガラス＋ダイヤ装飾を
            // 廃止し、白＋空色＋金のゲーム側プレートへ。大きな
            // キャンセルは置かず右上に小さい×だけ、点線なし。
            <div className="gacha-wait gacha-wait--plate" role="status" aria-live="polite">
              <button
                type="button"
                className="gacha-wait-cancel"
                disabled={!cancelArmed}
                aria-label={cancelArmed ? "キャンセルしてチケットを返却する" : "キャンセルは少し待ってから押せる"}
                title={cancelArmed ? "キャンセル（チケット返却）" : "キャンセル（少し待ってね）"}
                onClick={() => void cancelSummonWait()}
              >
                ×
              </button>
              <span className="gacha-wait-title font-dot">
                カード生成中<span className="gacha-wait-dots" aria-hidden="true"><i /><i /><i /></span>
              </span>
              <span className="gacha-wait-sub font-dot">{artSlow ? "生成に時間がかかってるよ。そのまま待ってね、自動で続けるよ" : "もうすぐ出るよ"}</span>
              {artWaitSec > 0 && (
                <p className="gacha-wait-note" role="status">
                  生成制限のため約{artWaitSec}秒待機中…回復したら自動で続けるよ
                </p>
              )}
              <span className="gacha-wait-bar" aria-hidden="true"><i /></span>
            </div>
          )}
          {(phase === "charge" || phase === "materialize") && summoned && artFailed && (
            <div className="gacha-wait gacha-wait--plate">
              <span className="gacha-wait-alert font-dot text-[15px]" role="alert">
                イラスト生成が完了しなかった
              </span>
              <span className="flex gap-1.5">
                <button
                  type="button"
                  className="dot-chip-btn min-h-[40px] rounded-xl px-4 text-[14px] font-bold text-[#5a3d05]"
                  onClick={() => {
                    if (summoned) awaitIllustration(summoned, summonTokenRef.current);
                  }}
                >
                  もう一度生成する
                </button>
                <button
                  type="button"
                  className="dot-chip-btn min-h-[40px] rounded-xl px-4 text-[14px] font-bold text-[#5a3d05]"
                  onClick={reset}
                >
                  やめる
                </button>
              </span>
            </div>
          )}
        </div>
      </div>
      )}

      {phase === "revealed" && summoned ? (
        <div
          className={`summon-reveal relative mx-auto mt-1 w-full summon-reveal--detail`}
          data-eject-tier={ejectTier >= 0 ? ejectTier : undefined}
          data-eject-variant={ejectTier >= 0 ? ejectVariant : undefined}
          style={{
            ["--eject-rc" as string]: ejectColor,
            // After a summon, ONLY the card (and its action
            // buttons) is on screen, sized so the whole thing
            // fits the viewport with no scrolling: the width is
            // capped by the height the card may take (5:7) —
            // see .summon-reveal in theme.css, which grows the
            // card much larger on desktop screens.
          }}
          {...(preview
            ? { role: "button" as const, "aria-label": "プレビューを閉じる" }
            : {})}
          onClick={() => {
            // The revealed sheet is the same box in both modes
            // and the card always sits at its top, so toggling
            // the preview never moves the card — the same rule
            // the collection detail follows. In preview a tap
            // anywhere returns to the summon result.
            if (preview) setPreview(false);
          }}
        >
          {/* Acquisition celebration (never in preview): rotating
              rarity rays, a white flash, falling dot confetti
              and the card flipping in — the rarer the card,
              the louder the party. */}
          {!preview && (
            <AcquisitionCelebration card={summoned.card} alreadyOwned={summoned.alreadyOwned} />
          )}
          {!preview && rarityUp && (
            <span className="nda-rarityup-reveal" role="status" aria-label="レアリティアップ！">
              <DopaBanner kind="rarity-up" />
            </span>
          )}
          <div className="summon-reveal-row flex flex-col items-center gap-3 sm:flex-row sm:items-start sm:gap-2">
          <div className="summon-reveal-cardcol w-full max-w-[min(97vw,470px)] sm:min-w-0 sm:max-w-none sm:flex-1">
          {/* Preview shows the card alone: the bare card face
              (frame and illustration only) — no HP, no stats,
              no skill banners, no buttons or any other UI
              painted over or around it. */}
          <div className={preview ? undefined : "reveal-card-in relative"}>
          <CardView
            tight
            onFormChange={setFormCard}
            fighter={summoned.card}
            bare={preview}
            startFused={preview && hasFusionPreview(summoned.card)}
            wins={summoned.card.wins}
            losses={summoned.card.losses}
            artPending={!artReady}
          />
          </div>
          </div>
          {(
            <aside className="summon-reveal-detail hidden w-full shrink-0 sm:block sm:w-[340px]">
              <SummonCardDetail card={withForm(summoned.card, formCard)} />
            </aside>
          )}
          </div>
          {!preview && (
          <>
          {summoned.alreadyOwned ? (
            <p className="mt-2 text-center text-[13px] font-bold text-[#7a5a10]">
              その名前のカードはもう持っているよ。チケットは減っていないよ。別の名前も試してみてね。
            </p>
          ) : (
            <p className="mt-2 text-center text-[14px] font-bold text-[#1e7d32]">
              カードを入手した！ +{summoned.cpGained}ジュエル
            </p>
          )}
          <div className="summon-reveal-actions mx-auto mt-3 grid w-full max-w-md grid-cols-2 gap-2">
            <button type="button" onClick={onBattle} className="col-span-2 min-h-[54px] rounded-xl text-[18px] font-black text-white" style={{ background: "linear-gradient(180deg,#ff7a3c,#d92b2b)", border: "2px solid #8a1408", boxShadow: "0 3px 0 #8a1408" }}>
              {t(getLanguage(), "fightNow")}
            </button>
            <button type="button" onClick={onDeck} className="min-h-[50px] rounded-xl bg-[#f4532a] text-[16px] font-bold text-white">
              デッキ編成
            </button>
            <button type="button" onClick={() => void shareCard(summoned.card)} aria-label={`${summoned.card.name}をシェアする`} className="min-h-[50px] rounded-xl text-[16px] font-bold text-white" style={{ background: "linear-gradient(90deg,#f06292,#9a5cf0)" }}>
              シェア
            </button>
            <button type="button" onClick={() => setPreview(true)} aria-label={`${summoned.card.name}のプレビューを見る`} className="min-h-[50px] rounded-xl text-[16px] font-bold text-white" style={{ background: "linear-gradient(180deg,#7b2fbf,#4a1d7a)" }}>
              プレビュー
            </button>
            <button type="button" data-nda-tut="gacha-again" onClick={reset} aria-label="もう一度ガチャする" className="min-h-[50px] rounded-xl text-[16px] font-bold" style={{ background: "linear-gradient(180deg,#fffaf0,#f3e5bd)", color: "#5a3d05", border: "2px solid #b98d2f", boxShadow: "0 3px 0 rgba(110,79,8,.8), inset 0 1px 0 #fff" }}>
              もう一度ガチャ
            </button>
          </div>
          </>
          )}
        </div>
      ) : mode === "code" ? (
        <CodeSummonView onDeck={onDeck} />
      ) : gachaBusy || phase === "charge" || phase === "materialize" || phase === "cutin" || summonChoices ? (
        // nda-gacha-ticket-hide-during-cinema-v1: 演出中（候補
        // 選択中も含む）は下部チケットを完全に消す。透明化や
        // 画面外移動ではなく、要素自体を描画しない。
        null
      ) : (
        ticketReturn ? (
          <>
            <div className="nda-ticket-spacer" aria-hidden="true" style={{ height: ticketSpacerH }} />
            {createPortal(
            <div ref={ticketReturnRef} className="nda-feed" aria-hidden="true"
              style={{ left: ticketReturn.left, top: ticketReturn.top, width: ticketReturn.width, height: ticketReturn.height, ["--gacha-ticket-art" as string]: `url(${gachaTicketArt})` } as CSSProperties}>
              <b>GACHA TICKET</b>
              <em className="nda-feed-name">{ticketReturn.label}</em>
            </div>, document.body)}
          </>
        ) : ticketFeed ? (
          <>
            {/* nda-ticket-feed-v1: 縦チケットが口へ吸い込まれる。
                機体は通常サイズ・通常位置のまま。 */}
            <div className="nda-ticket-spacer" aria-hidden="true" style={{ height: ticketSpacerH }} />
            {/* nda-ticket-feed-v2: 祖先のoverflow/transformに
                切られないようbody直下へポータルする。 */}
            {createPortal(<>
            <div
              ref={ticketFeedSlotRef}
              className="nda-feed-slot"
              aria-hidden="true"
              style={{ left: ticketFeed.slotLeft, top: ticketFeed.slotTop, width: ticketFeed.slotW + 26 }}
            />
            <div
              ref={ticketFeedRef}
              className="nda-feed"
              aria-hidden="true"
              style={{
                left: ticketFeed.left, top: ticketFeed.top,
                width: ticketFeed.width, height: ticketFeed.height,
                ["--gacha-ticket-art" as string]: `url(${gachaTicketArt})`,
              } as CSSProperties}
            >
              <b>GACHA TICKET</b>
              <em className="nda-feed-name">{ticketFeed.label}</em>
            </div>
            </>, document.body)}
          </>
        ) : insertedKind && phase === "idle" && !summonChoices ? (
          <>
          <div className="nda-ticket-spacer" aria-hidden="true" style={{ height: ticketSpacerH }} />
          <div ref={dialCloseupRef} className={`gacha-dial-closeup${gachaSkinYuumonActive() ? " gacha-dial-closeup--yuumon" : gachaSkinOzoraActive() ? " gacha-dial-closeup--ozora" : gachaSkinYumehyouActive() ? " gacha-dial-closeup--yumehyou" : ""}`} role="dialog" aria-label="ダイヤルを円を描いて時計回りに回す" data-nda-gacha-skin-dial="yuumon-v1">
            <div
              ref={dialBigRef}
              className="gacha-dial-big nda-next-glow"
              role="slider"
              tabIndex={0}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="ダイヤルを円を描いて時計回りに回す"
              onPointerDown={dialStart(insertedKind)}
              onPointerMove={dialMove}
              onPointerUp={dialEnd}
              onPointerCancel={dialCancel}
              onKeyDown={dialKey(insertedKind)}
            >
              <span className="gacha-dial-rays" aria-hidden="true" />
              <span className="gacha-dial-big-ring" aria-hidden="true" />
              <span
                ref={dialWheelRef}
                className="gacha-dial-big-wheel"
                aria-hidden="true"
                style={{ transition: "none", backgroundImage: `url(${gachaSkinYuumonActive() ? gachaDialYuumonArt : gachaSkinOzoraActive() ? gachaDialOzoraArt : gachaSkinYumehyouActive() ? gachaDialYumehyouArt : gachaDialArt})` }}
              >
                <img className="gacha-dial-big-art" src={gachaSkinYuumonActive() ? gachaDialYuumonArt : gachaSkinOzoraActive() ? gachaDialOzoraArt : gachaSkinYumehyouActive() ? gachaDialYumehyouArt : gachaDialArt} alt="" draggable={false} />
              </span>
              <span className="gacha-dial-big-hub font-dot" aria-hidden="true">？</span>
              
            </div>
            <span className={`gacha-dial-closeup-hint gacha-dial-mawase font-dot${dialReverse ? " gacha-dial-closeup-hint--reverse" : ""}`} aria-hidden="true"><span className="gacha-dial-mawase-text" data-text="回せ！">回せ！</span></span>
            <button type="button" className="nda-dial-cancel font-dot" aria-label="中止してチケットを取り出す" onClick={ejectTicket}>×</button>
          </div>
          </>
        ) : (
        <div
          ref={ticketElRef}
          id="platinum-ticket"
          className={`platinum-ticket${ticketDrag.active ? " platinum-ticket--dragging" : ""}${nameError ? " platinum-ticket--error" : ""}`}
          style={{ transform: `translate(${ticketPos.x}px, ${ticketPos.y}px) rotate(${ticketDrag.active ? -2.5 : -1}deg)`, ["--gacha-ticket-art" as string]: `url(${gachaTicketArt})` }}
          role="button"
          tabIndex={0}
          onKeyDown={ticketKey}
          data-drop-target={ticketDrag.target ?? ""}
          aria-label="チケットをつかんでガチャへ入れる。キーボードでは上キーで上の段、下キーで下の段"
          onPointerDown={ticketDragStart}
          onPointerMove={ticketDragMove}
          onPointerUp={ticketDragEnd}
          onPointerCancel={ticketDragCancel}
        >
          <div className="platinum-ticket-head">
            <span className="platinum-ticket-title">GACHA TICKET</span>
          </div>
          <div className="platinum-ticket-row">
            <input
              id="summon-name"
              {...FIELDS.generateCard.name}
              // nda-polish-input-hint-v1: スマホで自動入力候補が
              // チケットを覆わないようにする。
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="done"
              value={name}
              onChange={(e) => { setName(e.target.value); setNameConfirmed(false); if (nameError) setNameError(null); }}
              aria-invalid={nameError ? true : undefined}
              aria-describedby={nameError ? "summon-name-error" : undefined}
              // nda-gacha-no-enter-v1: Enterでは投入しない
              // （IME変換確定も含め、ガチャはチケット投入と
              // ダイヤルを回す操作でのみ進む）。
              onKeyDown={(e) => {
                if (e.nativeEvent.isComposing) return;
                // nda-surume-usability-v1: Enterは名前確定だけ。
                // ガチャ投入・ダイヤルは進まない。
                if (e.key === "Enter") { e.preventDefault(); confirmName(); return; }
                // nda-polish-name-esc-clear-v1: Escで名前を一気に
                // 消せる（空ならカーソルを外す）。打ち直しが速い。
                else if (e.key === "Escape") { e.preventDefault(); if (name) clearTicket(); else e.currentTarget.blur(); }
              }}
              placeholder="名前を入力してね"
              className={`platinum-ticket-name font-dot${!name.trim() ? " nda-next-glow" : ""}`}
            />
            <button
              type="button"
              className={`platinum-ticket-btn platinum-ticket-confirm font-dot${name.trim() ? " nda-next-glow" : ""}`}
              aria-label={nameConfirmed && !tutorialStepId()?.endsWith("-name") ? (tutorialSlotLock() === "item" ? "下の段へ入れる" : "上の段へ入れる") : "名前を決定する"}
              disabled={!name.trim()}
              onClick={() => {
                // nda-tutorial-cancel-ticket-v1: 名前ステップでは確定済みでも
                // 「決定」として進める（失敗リトライで詰まない）。
                if (nameConfirmed && !tutorialStepId()?.endsWith("-name")) insertTicket(tutorialSlotLock() ?? "monster");
                else confirmName();
              }}
            >
              {nameConfirmed && !tutorialStepId()?.endsWith("-name") ? (tutorialSlotLock() === "item" ? "下の段へ" : "上の段へ") : "決定"}
            </button>
            {nameConfirmed && !tutorialSlotLock() && (
              <button
                type="button"
                className="platinum-ticket-btn platinum-ticket-confirm font-dot"
                aria-label="下の段へ入れる（SPカード）"
                disabled={!name.trim()}
                onClick={() => insertTicket("item")}
              >
                下の段へ
              </button>
            )}
          </div>
        </div>
        )
      )}
      {/* nda-10ren-name-suggest-v1: おすすめ名前／10連の入口。
          チュートリアル中と演出中は出さない。各UIゲーム風ドット。 */}
      {phase === "idle" && !gachaBusy && !insertedKind && !ticketFeed && !ticketReturn && mode === "name" && !tutorialStepId() && (
        <div className="nda-ten-row font-dot" data-nda-10ren="row-v1">
          <button type="button" className="nda-ten-btn" onClick={openTen} aria-label="今日のおすすめ名前と10連ガチャを開く">おすすめ名前・10連</button>
        </div>
      )}
      {tenOpen && createPortal(
        <div className="nda-ten-layer" role="dialog" aria-modal="true" aria-label="おすすめ名前と10連ガチャ" data-nda-10ren="dialog-v1">
          <div className="nda-ten-panel font-dot">
            <p className="nda-ten-title">今日のおすすめ名前</p>
            <div className="nda-ten-chips">
              {todaySuggest.map((n) => (
                <button key={n} type="button" className="nda-ten-chip" aria-label={`${n}をチケットに入れる`}
                  onClick={() => { setName(n); setNameConfirmed(false); setNameError(null); setTenOpen(false); }}>{n}</button>
              ))}
            </div>
            <p className="nda-ten-title">10連ガチャ</p>
            <p className="nda-ten-note">チケット10枚・イラストはオート</p>
            <div className="nda-ten-names">
              {tenNames.map((n, i) => {
                const r = tenResults[i];
                return (
                  <span key={`${n}-${i}`} className={`nda-ten-name${r?.card ? " nda-ten-name--done" : ""}${r?.error ? " nda-ten-name--err" : ""}`}
                    style={r?.card ? { borderColor: RARITY_COLOR[r.card.rarity] ?? "#b98d2f", boxShadow: `0 0 0 2px ${RARITY_COLOR[r.card.rarity] ?? "#b98d2f"}, 3px 3px 0 rgba(58,36,0,.85)` } : undefined}>
                    {r?.card ? `${RARITY_LABEL[r.card.rarity] ?? ""} ${r.card.name}` : r?.error ? `${n}（出なかった）` : n}
                  </span>
                );
              })}
            </div>
            {tenResults.some((r) => r.card) && (
              <div className="nda-ten-grid">
                {tenResults.filter((r) => r.card).map((r) => (
                  <div key={r.card!.id} className="nda-ten-cell" style={{ borderColor: RARITY_COLOR[r.card!.rarity] ?? "#b98d2f" }}>
                    <CardTile fighter={r.card!} artPriority="low" />
                  </div>
                ))}
              </div>
            )}
            {tenResults.some((r) => r.error && !r.name) && (
              <p className="nda-ten-error" role="alert">{tenResults.find((r) => r.error && !r.name)?.error}</p>
            )}
            {!tenRunning && tenResults.filter((r) => r.card).length > 0 && (
              <p className="nda-ten-done" role="status">10連完了！ {tenResults.filter((r) => r.card && !r.alreadyOwned).length}枚ゲット</p>
            )}
            <div className="nda-ten-actions">
              <button type="button" className="nda-ten-btn" disabled={tenRunning}
                onClick={() => { setTenNames(makeSuggestNames(10, Math.floor(Math.random() * 1_000_000_000) + 1)); setTenResults([]); }}>名前を変える</button>
              {tenRunning ? (
                <button type="button" className="nda-ten-btn nda-ten-btn--main" onClick={() => { tenStopRef.current = true; }}>止める（{tenResults.length}/10）</button>
              ) : (
                <button type="button" className="nda-ten-btn nda-ten-btn--main nda-next-glow" onClick={() => void runTen()}>10連ガチャ！</button>
              )}
              <button type="button" className="nda-ten-btn" disabled={tenRunning} onClick={() => setTenOpen(false)}>閉じる</button>
            </div>
          </div>
        </div>, document.body)}
      {/* nda-ticket-note-remove-v1 (2027-01-02 未來指示): チケット下の
          説明は完全撤廃。名前まわりの案内・エラーは黄色い地で
          チケット下に出さず、左の赤ポップアップで出す。 */}
      {nameError && !pendingCustomArt && (
        <div id="summon-name-error" role="alert" data-nda-name-error-popup="v1"
          className="nda-name-error-popup nda-popup-left fixed z-[395] font-dot">
          <div><p>{nameError}</p></div>
        </div>
      )}
      {pendingCustomArt && createPortal(
        // nda-orica-layer-v1 (2027-01-02 未來指示「レイヤーで分けるべき」
        // 「ガチャも小さくなっちゃってる」): ガチャ画面のレイアウト内に
        // 入れず、body直下の最前面レイヤーに分ける。ガチャは縮まない。
        <div className="nda-orica-layer" style={{ position: "fixed", inset: 0, zIndex: 9990, display: "flex", alignItems: "center", justifyContent: "center", padding: "20px", background: "rgba(10,8,24,0.55)" }} role="dialog" aria-modal="true" aria-label="オリカのイラスト選択" data-nda-orica-custom-prompt="v4-fresh">
          <div className="nda-orica-art-mode font-dot w-full max-w-[420px] px-4 py-4 text-center" style={{ background: "repeating-conic-gradient(rgba(138,106,36,.12) 0% 25%, transparent 0% 50%) 0 0 / 4px 4px, linear-gradient(180deg,#fff8dc 0 50%,#ffe9a8 50% 100%)", filter: "drop-shadow(3px 3px 0 rgba(58,36,0,.85))" }}>
            <p className="text-[17px] font-black text-[#4a3200]">オリカのイラスト</p>
            <p className="mt-1 text-[12.5px] font-bold text-[#6b4d12]">{pendingCustomArt.first ? "最初のオリジナルだよ。イラストをオート／カスタムで選んでね。" : "カスタムの指示は毎回新規入力だよ。"}見た目だけ。仕様は自動だよ。</p>
            <div className="nda-orica-art-mode-row mt-3" role="radiogroup" aria-label="オリカのイラストを選ぶ">
              {([["auto", "オート"], ["custom", "カスタム"]] as const).map(([v, label]) => (
                <button key={v} type="button" role="radio" aria-checked={oricaPromptMode === v}
                  className={`nda-orica-art-mode-btn${oricaPromptMode === v ? " nda-orica-art-mode-btn--on" : ""}`}
                  onClick={() => { setOricaPromptMode(v); setNameError(null); }}>{label}</button>
              ))}
            </div>
            {oricaPromptMode === "custom" && (
              <textarea id="orica-custom-art" value={oricaCustomArt} maxLength={160} rows={3} autoFocus
                onChange={(e) => { setOricaCustomArt(e.target.value); if (nameError) setNameError(null); }}
                placeholder="見た目の指示（例：銀髪・青いマント・星空）"
                aria-label="カスタムイラストの指示"
                className="nda-orica-custom-art-input font-dot" />
            )}
            {nameError && <p role="alert" className="mt-2 text-[13px] font-bold text-[#b3261e]">{nameError}</p>}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button type="button" onClick={cancelCustomArt} className="nda-orica-art-mode-btn font-dot">やめる</button>
              <button type="button" onClick={confirmCustomArt} className="nda-orica-art-mode-btn nda-orica-art-mode-btn--on font-dot">{oricaPromptMode === "custom" ? "この指示で生成" : "オートで生成"}</button>
            </div>
          </div>
        </div>, document.body)}
      {confirmErase && (
        <div className="fixed inset-0 z-[400] flex items-center justify-center px-5" style={{ background: "rgba(10,8,24,0.62)" }} role="dialog" aria-modal="true" aria-label="データ完全消去の確認" data-nda-aikotoba-monster="v1">
          <div className="w-full max-w-[420px] rounded-2xl p-5" style={{ background: "radial-gradient(rgba(138,106,36,0.10) 1px, transparent 1.4px) 0 0 / 9px 9px, linear-gradient(180deg, #fffaf0 0%, #f7ead0 58%, #ecd9a8 100%)", border: "2px solid #a87b14", boxShadow: "0 3px 0 #6e4f08, 0 12px 28px rgba(74,48,8,0.35), inset 0 1.5px 0 #fff" }}>
            <p className="font-dot text-center text-[19px] font-black text-[#b3261e]">データを完全に消す？</p>
            <p className="mt-2 text-center text-[13.5px] leading-relaxed text-[#6b4d12]">
              カード・ジュエル・チケット・デッキ・Lv・ストーリー進行・名前・アバターが全部消えて、最初からやり直しになるよ。戻せないよ。
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button type="button" disabled={erasing} onClick={() => setConfirmErase(false)} className="font-dot min-h-[48px] rounded-xl text-[15px] font-black text-[#5a3d05]" style={{ background: "linear-gradient(180deg,#fffdf2,#ffe9a8)", border: "1.5px solid #b98d2f" }}>やめる</button>
              <button type="button" disabled={erasing} onClick={() => { setErasing(true); void performDataErase().catch((e) => { setErasing(false); setConfirmErase(false); setNameError(e instanceof Error ? e.message : "消去に失敗しました"); }); }} className="font-dot min-h-[48px] rounded-xl text-[15px] font-black text-white disabled:opacity-50" style={{ background: "linear-gradient(180deg,#e05545,#b3261e)", border: "1.5px solid #7c1d10" }}>
                {erasing ? "消してる…" : "完全に消す"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


// ---- Card sort & filter (shared by コレクション / デッキ編成) ----
// Wide conditions: free text (name / epithet / skill / ability),
// rarity, element (main or sub), class, and trait toggles
// （回復・蘇生持ち / 全体技持ち / アビリティあり）, plus sorting
// by 入手順 / 名前 / HP / こうげき / すばやさ / 技威力 /
// レアリティ / 勝利数 in either direction.
type SortKey = "new" | "name" | "hp" | "atk" | "def" | "spd" | "power" | "rarity" | "wins";
type CardFilterState = {
  query: string;
  rarities: string[];
  elements: string[];
  classes: string[];
  healOnly: boolean;
  allTargetOnly: boolean;
  abilityOnly: boolean;
  favOnly: boolean;
  sort: SortKey;
  dir: 1 | -1;
};
const EMPTY_FILTER: CardFilterState = {
  query: "",
  rarities: [],
  elements: [],
  classes: [],
  healOnly: false,
  allTargetOnly: false,
  abilityOnly: false,
  favOnly: false,
  sort: "new",
  dir: -1,
};
const RARITY_ORDER: Record<string, number> = {
  normal: 0, rare: 1, sr: 2, ultra: 3, legend: 4, lr: 5,
};
function filterActiveCount(f: CardFilterState): number {
  return (
    (f.query.trim() ? 1 : 0) +
    f.rarities.length +
    f.elements.length +
    f.classes.length +
    (f.healOnly ? 1 : 0) +
    (f.allTargetOnly ? 1 : 0) +
    (f.abilityOnly ? 1 : 0) +
    (f.favOnly ? 1 : 0)
  );
}
function applyCardFilter(cards: Card[], f: CardFilterState, favorites?: ReadonlySet<number>): Card[] {
  const q = f.query.trim();
  const out = cards.filter((c) => {
    if (q) {
      const hay = [c.name, c.epithet, c.skill1Name, c.skill2Name, c.abilityName ?? "", ELEMENT_NAMES[c.elementId] ?? "", c.subElementId ? (ELEMENT_NAMES[c.subElementId] ?? "") : "", RARITY_LABEL[c.rarity] ?? "", CLASS_NAMES[c.classId] ?? ""].join(" ");
      if (!hay.includes(q)) return false;
    }
    if (f.rarities.length && !f.rarities.includes(c.rarity)) return false;
    if (
      f.elements.length &&
      !f.elements.includes(c.elementId) &&
      !(c.subElementId && f.elements.includes(c.subElementId))
    )
      return false;
    if (f.classes.length && !f.classes.includes(c.classId)) return false;
    if (
      f.healOnly &&
      !isHealSkill(c.skill1Name) &&
      !isHealSkill(c.skill2Name) &&
      !isReviveSkill(c.skill1Name) &&
      !isReviveSkill(c.skill2Name)
    )
      return false;
    if (f.allTargetOnly) {
      const species = (c.appearance as Appearance).species;
      if (
        skillScopeMarkForDesc(c.skill1Name, species, 1, c.skill1Desc, c.skill1Power) !== "全" &&
        skillScopeMarkForDesc(c.skill2Name, species, 2, c.skill2Desc, c.skill2Power) !== "全"
      )
        return false;
    }
    if (f.abilityOnly && !c.abilityName) return false;
    if (f.favOnly && !(favorites?.has(c.id))) return false;
    return true;
  });
  const keyOf = (c: Card): number | string => {
    switch (f.sort) {
      case "name": return c.name;
      case "hp": return c.hp;
      case "atk": return c.atk;
      case "def": return defenseOf(c);
      case "spd": return c.spd;
      case "power": return c.skill1Power + c.skill2Power;
      case "rarity": return RARITY_ORDER[c.rarity] ?? 0;
      case "wins": return c.wins;
      default: return c.id;
    }
  };
  return out.sort((a, b) => {
    const ka = keyOf(a);
    const kb = keyOf(b);
    const cmp =
      typeof ka === "string" && typeof kb === "string"
        ? ka.localeCompare(kb, "ja")
        : Number(ka) - Number(kb);
    return cmp * f.dir || b.id - a.id;
  });
}

function CardFilterBar({
  cards,
  value,
  onChange,
  resultCount,
}: {
  cards: Card[];
  value: CardFilterState;
  onChange: (f: CardFilterState) => void;
  resultCount: number;
}) {
  const [open, setOpen] = useState(false);
  const active = filterActiveCount(value);
  const present = (pick: (c: Card) => (string | null | undefined)[]) => {
    const seen = new Set<string>();
    for (const c of cards) for (const v of pick(c)) if (v) seen.add(v);
    return [...seen];
  };
  const rarities = present((c) => [c.rarity]).sort(
    (a, b) => (RARITY_ORDER[b] ?? 0) - (RARITY_ORDER[a] ?? 0),
  );
  const elements = present((c) => [c.elementId, c.subElementId]);
  const classes = present((c) => [c.classId]);
  const toggleIn = (list: string[], v: string) =>
    list.includes(v) ? list.filter((x) => x !== v) : [...list, v];
  const chip = (label: string, on: boolean, onClick: () => void, color?: string) => (
    <button
      key={label}
      type="button"
      aria-pressed={on}
      aria-label={`${label}で絞り込む`}
      onClick={onClick}
      className="min-h-[32px] rounded-full px-2.5 font-dot text-[12px] transition-transform active:translate-y-[1px]"
      style={{
        background: on ? `linear-gradient(180deg,#fff8,transparent 55%), ${color ?? "#f4c92f"}` : "linear-gradient(180deg,#fffdf2,#ffedb8)",
        color: on ? "#2a1c00" : "#6b4d12",
        border: `1.5px solid ${on ? "#8a5a00" : "#b98d2f"}`,
        boxShadow: on ? "0 2px 0 #6e4f08, 0 0 10px rgba(244,201,47,.55)" : "0 2px 0 rgba(110,79,8,.45)",
        fontWeight: on ? 900 : 700,
      }}
    >
      {label}
    </button>
  );
  const sortOptions: { id: SortKey; label: string }[] = [
    { id: "new", label: "入手順" },
    { id: "name", label: "名前" },
    { id: "hp", label: "HP" },
    { id: "atk", label: "こうげき" },
    { id: "def", label: "ぼうぎょ" },
    { id: "spd", label: "すばやさ" },
    { id: "power", label: "技威力合計" },
    { id: "rarity", label: "レアリティ" },
    { id: "wins", label: "勝利数" },
  ];
  // nda-filter-selected-v1: 今何で絞り込んでいるか、パネルを
  // 閉じていても一目で分かる条件チップ列（タップで個別解除）。
  const activeConditions: { label: string; clear: () => void }[] = [
    ...(value.query.trim()
      ? [{ label: `「${value.query.trim()}」`, clear: () => onChange({ ...value, query: "" }) }]
      : []),
    ...value.rarities.map((r) => ({
      label: RARITY_LABEL[r] ?? r,
      clear: () => onChange({ ...value, rarities: value.rarities.filter((x) => x !== r) }),
    })),
    ...value.elements.map((el) => ({
      label: ELEMENT_NAMES[el] ?? el,
      clear: () => onChange({ ...value, elements: value.elements.filter((x) => x !== el) }),
    })),
    ...value.classes.map((cl) => ({
      label: CLASS_NAMES[cl] ?? cl,
      clear: () => onChange({ ...value, classes: value.classes.filter((x) => x !== cl) }),
    })),
    ...(value.healOnly ? [{ label: "回復・蘇生持ち", clear: () => onChange({ ...value, healOnly: false }) }] : []),
    ...(value.allTargetOnly ? [{ label: "全体技持ち", clear: () => onChange({ ...value, allTargetOnly: false }) }] : []),
    ...(value.abilityOnly ? [{ label: "アビリティあり", clear: () => onChange({ ...value, abilityOnly: false }) }] : []),
    ...(value.favOnly ? [{ label: "★ お気に入り", clear: () => onChange({ ...value, favOnly: false }) }] : []),
  ];
  return (
    <div className="card-filter-bar mb-3">
      <div className="flex gap-2">
        <input
          type="search"
          value={value.query}
          onChange={(e) => onChange({ ...value, query: e.target.value })}
          placeholder="名前・技で検索"
          aria-label="カードを検索"
          data-nda-polish="search-input-hints-v1"
          data-has-query={value.query.trim() ? "true" : "false"}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="search"
          className="min-h-[42px] min-w-0 flex-1 rounded-xl px-3 text-[14px] font-bold text-[#3a2c08] placeholder:text-[#9a7b3a]"
          style={{ background: "radial-gradient(rgba(185,141,47,0.12) 1.5px, transparent 1.7px) 0 0 / 12px 12px, linear-gradient(#fffdf2,#fff6dd)", border: "2px solid #b98d2f", boxShadow: "inset 0 2px 6px rgba(138,106,36,0.22), 0 2px 0 rgba(110,79,8,.45)", caretColor: "#b96f06" }}
        />
        <button
          type="button"
          aria-expanded={open}
          aria-label="絞り込みと並び替えを開く"
          data-filter-active={active > 0 ? "true" : "false"}
          onClick={() => setOpen((o) => !o)}
          className="min-h-[42px] shrink-0 rounded-xl px-3 font-dot text-[13px]"
          style={{
            background: active ? "linear-gradient(180deg,#ffe98a,#f4c92f)" : "linear-gradient(180deg,#fffdf2,#ffedb8)",
            color: active ? "#2a1c00" : "#6b4d12",
            border: `2px solid ${active ? "#8a5a00" : "#b98d2f"}`,
            boxShadow: "0 3px 0 #6e4f08, 0 6px 14px rgba(110,79,8,.25)",
            fontWeight: 900,
          }}
        >
          絞り込み{active ? ` ${active}` : ""} {open ? "▴" : "▾"}
        </button>
      </div>
      {activeConditions.length > 0 && (
        <div className="nda-active-filters mt-2 flex flex-wrap items-center gap-1.5" role="status" aria-label="絞り込み中の条件">
          <span className="font-dot text-[12px] font-black text-[#b35400]">絞り込み中</span>
          {activeConditions.map((c) => (
            <button
              key={c.label}
              type="button"
              aria-label={`${c.label}の絞り込みを解除`}
              onClick={c.clear}
              className="nda-active-filter-chip font-dot min-h-[30px] rounded-full px-2.5 text-[12px]"
            >
              {c.label} ×
            </button>
          ))}
        </div>
      )}
      {open && (
        <div
          className="card-filter-panel mt-2 rounded-2xl p-3"
          style={{ background: "radial-gradient(rgba(185,141,47,0.13) 1.5px, transparent 1.7px) 0 0 / 12px 12px, linear-gradient(180deg,#fffdf2,#fff3cf)", border: "2px solid #b98d2f", boxShadow: "0 4px 0 #6e4f08, 0 12px 26px rgba(110,79,8,.28), inset 0 1.5px 0 #fff" }}
        >
          <p className="font-dot text-[12px] text-[#7a5a10] font-black">並び替え（{resultCount}枚表示中）</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {sortOptions.map((o) =>
              chip(o.label, value.sort === o.id, () => onChange({ ...value, sort: o.id }), "#f4c92f"),
            )}
            <button
              type="button"
              aria-label={value.dir === -1 ? "降順。押すと昇順" : "昇順。押すと降順"}
              onClick={() => onChange({ ...value, dir: value.dir === -1 ? 1 : -1 })}
              className="min-h-[32px] rounded-full px-2.5 font-dot text-[12px] font-bold"
              style={{ background: "linear-gradient(180deg,#ffe98a,#f4c92f)", color: "#2a1c00", border: "1.5px solid #8a5a00", boxShadow: "0 2px 0 #6e4f08" }}
            >
              {value.dir === -1 ? "降順 ↓" : "昇順 ↑"}
            </button>
          </div>
          <p className="mt-3 font-dot text-[12px] text-[#7a5a10] font-black">レアリティ</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {rarities.map((r) =>
              chip(RARITY_LABEL[r] ?? r, value.rarities.includes(r), () =>
                onChange({ ...value, rarities: toggleIn(value.rarities, r) }),
                RARITY_COLOR[r],
              ),
            )}
          </div>
          <p className="mt-3 font-dot text-[12px] text-[#7a5a10] font-black">属性（メイン・サブ）</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {elements.map((el) =>
              chip(ELEMENT_NAMES[el] ?? el, value.elements.includes(el), () =>
                onChange({ ...value, elements: toggleIn(value.elements, el) }),
                ELEMENT_COLORS[el],
              ),
            )}
          </div>
          <p className="mt-3 font-dot text-[12px] text-[#7a5a10] font-black">種類</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {classes.map((cl) =>
              chip(CLASS_NAMES[cl] ?? cl, value.classes.includes(cl), () =>
                onChange({ ...value, classes: toggleIn(value.classes, cl) }),
              ),
            )}
          </div>
          <p className="mt-3 font-dot text-[12px] text-[#7a5a10] font-black">特徴</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {chip("回復・蘇生持ち", value.healOnly, () => onChange({ ...value, healOnly: !value.healOnly }), "#b5e048")}
            {chip("全体技持ち", value.allTargetOnly, () => onChange({ ...value, allTargetOnly: !value.allTargetOnly }), "#f49ac1")}
            {chip("アビリティあり", value.abilityOnly, () => onChange({ ...value, abilityOnly: !value.abilityOnly }), "#a3cc2e")}
          </div>
          {active > 0 && (
            <button
              type="button"
              onClick={() => onChange({ ...EMPTY_FILTER, sort: value.sort, dir: value.dir })}
              className="mt-3 min-h-[36px] w-full rounded-xl font-dot text-[13px] font-black text-[#5a3d05] active:translate-y-[1px]"
              style={{ background: "linear-gradient(180deg,#fffdf2,#ffe9b0)", border: "2px solid #b98d2f", boxShadow: "0 3px 0 #6e4f08" }}
            >
              絞り込みをリセット
            </button>
          )}
        </div>
      )}
    </div>
  );
}

type AlbumTab = "monster" | "item" | "rental" | "mycolle" | "paint" | "trade"; // nda-urlr-tab-remove-v1 UR・LRタブ廃止・中身はモンスターへ // nda-mycolle-v1 nda-paint-v1 nda-trade-v1

// ---- Collection joy helpers ----------------------------------
// Favourites live on this device only (localStorage): a ★ the
// player can pin on the cards they love, then filter to just
// those when the collection grows past easy browsing.
const FAVORITES_KEY = "nda-favorites-v1";
function loadFavorites(): Set<number> {
  try {
    const raw = window.localStorage.getItem(FAVORITES_KEY);
    const arr = raw ? (JSON.parse(raw) as unknown) : [];
    return new Set(Array.isArray(arr) ? arr.filter((n): n is number => typeof n === "number") : []);
  } catch {
    return new Set();
  }
}
function saveFavorites(favs: ReadonlySet<number>) {
  try {
    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify([...favs]));
  } catch {
    // Storage unavailable; favourites just won't persist.
  }
}

// Collection milestones: the next round number to chase, so
// every new card visibly moves the bar.
const COLLECTION_MILESTONES = [10, 25, 50, 75, 100, 150, 200, 250, 300, 400, 500, 750, 1000];
function milestoneFor(count: number): { prev: number; next: number | null; pct: number } {
  const next = COLLECTION_MILESTONES.find((m) => count < m) ?? null;
  const prev = [...COLLECTION_MILESTONES].reverse().find((m) => count >= m) ?? 0;
  const pct = next ? Math.min(100, Math.round(((count - prev) / (next - prev)) * 100)) : 100;
  return { prev, next, pct };
}

// The canonical element set for the 属性コレクション: legacy
// ids (fire / forest / holy) fold into their modern twins so
// the coverage count never double-counts one element.
const CANONICAL_ELEMENTS = [
  "normal", "fire", "water", "wind", "leaf", "thunder", "light",
  "psycho", "dark", "metal", "lovely", "horror", "brave",
  "faker", "creepy", "dragon", "earth", "ice",
];
function canonicalElement(id: string): string {
  if (id === "flame") return "fire"; // nda-heat-unify-v1 旧flameもヒート
  if (id === "forest") return "leaf";
  if (id === "holy") return "light";
  if (id === "battle") return "brave"; // バトル→ブレイブ統一
  return id;
}
function ownedElements(cards: Card[]): Set<string> {
  const owned = new Set<string>();
  for (const c of cards) {
    if (c.classId === "item") continue;
    owned.add(canonicalElement(c.elementId));
    if (c.subElementId) owned.add(canonicalElement(c.subElementId));
  }
  return owned;
}

// The milestone progress bar shared by the カード hub and the
// collection: how far the haul has come and what is next.
function MilestoneBar({ count }: { count: number }) {
  const { next, pct } = milestoneFor(count);
  return (
    <div aria-label={next ? `次の節目${next}枚まであと${next - count}枚` : "コレクションの節目をすべて達成"}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="font-dot text-[12px] text-[#8a5a00]" style={{ textShadow: "0 1px 0 #fff" }}>
          {next ? `あと${next - count}枚で ${next}枚達成！` : "節目をすべて達成！"}
        </span>
        <span className="font-dot text-[11px] text-[#7a5a1e]">{count}枚</span>
      </div>
      <div
        className="collection-progress-track mt-1 h-2.5 overflow-hidden rounded-full"
        style={{ background: "linear-gradient(180deg,#e8d29a,#d9bd7a)", border: "1.5px solid #a87b14", boxShadow: "inset 0 2px 4px rgba(110,79,8,0.45)" }}
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className="collection-progress-fill h-full rounded-full transition-all duration-500"
          style={{
            width: `${Math.max(pct, count > 0 ? 4 : 0)}%`,
            background: "linear-gradient(90deg,#38bdf8,#3ecf8a 55%,#f4c92f)",
            boxShadow: "0 0 10px rgba(244,201,47,0.65)",
          }}
        />
      </div>
    </div>
  );
}

// nda-ex-evolve-v1 (2026-12-29 未來指示): コレクション詳細の
// 「詳細を開く」の右にEX化。5000ジュエル、レアリティ不変。
function ExEvolveButton({ card }: { card: Card }) {
  const queryClient = useQueryClient();
  const [confirming, setConfirming] = useState(false);
  const [exShow, setExShow] = useState(false); // nda-ex-evolve-show-v1
  const [revertShow, setRevertShow] = useState(false); // nda-ex-revert-show-v1
  const species = (card.appearance as Appearance).species ?? "";
  const exUnlocked = !!(card.appearance as Appearance & { exUnlocked?: boolean }).exUnlocked;
  const exPossible = !!(card.appearance as any)?.exPossible; // nda-ex-rare-v1
  const exForm = !!(card.appearance as any)?.exForm;
  const exEvolve = useMutation({
    mutationFn: async () => await api.exEvolveCard({ cardId: card.id }),
    onSuccess: () => { setConfirming(false); setExShow(true); void queryClient.invalidateQueries(); },
  });
  const exRevert = useMutation({
    mutationFn: async () => await api.exRevertCard({ cardId: card.id }),
    onSuccess: () => { setConfirming(false); setRevertShow(true); void queryClient.invalidateQueries(); },
  });
  if (revertShow) {
    const baseArt = FULL_CARD_ART[species.replace(/-ex$/, "")]?.src ?? (card as any).artUrl ?? undefined;
    return createPortal(
      <div role="dialog" aria-label={`${card.name}が元に戻った`} data-nda-ex-revert-show="v1"
        className="fixed inset-0 z-[300] flex flex-col items-center justify-center overflow-hidden"
        style={{ background: "radial-gradient(circle at 50% 42%, rgba(255,255,255,.95), rgba(224,242,254,.9) 45%, rgba(30,41,59,.92) 100%)" }}
        onClick={() => setRevertShow(false)}>
        <p className="font-pop relative z-10 text-[30px] font-black italic" style={{ color: "#fff", WebkitTextStroke: "2px #12081f", textShadow: "3px 3px 0 #12081f" }}>元に戻った！</p>
        {baseArt && <img src={baseArt} alt="" aria-hidden="true" draggable={false} className="nda-ex-revert-card relative z-10 mt-3 w-[min(68vw,300px)] rounded-2xl" style={{ aspectRatio: "3/4", objectFit: "cover", border: "4px solid #12081f", boxShadow: "0 0 0 3px #fff, 0 18px 44px rgba(0,0,0,.5)" }} />}
        <p className="font-dot relative z-10 mt-3 text-[15px] font-black text-white" style={{ textShadow: "2px 2px 0 #12081f" }}>{card.name}</p>
        <p className="font-dot relative z-10 mt-1 text-[12px] font-bold text-white/90" style={{ textShadow: "1px 1px 0 #12081f" }}>いつでも無料でEX化できるよ</p>
        <p className="font-dot relative z-10 mt-4 text-[12px] font-bold text-white/85">タップでとじる</p>
      </div>, document.body);
  }
  if (exShow) {
    const exArt = FULL_CARD_ART[`${species}-ex`]?.src ?? (card as any).artUrl ?? undefined; // nda-ex-art-v1
    return createPortal(
      <div role="dialog" aria-label={`${card.name}がEX化した`} data-nda-ex-show="v1"
        className="fixed inset-0 z-[300] flex flex-col items-center justify-center overflow-hidden"
        style={{ background: "radial-gradient(circle at 50% 42%, rgba(255,255,255,.92), rgba(186,230,253,.88) 42%, rgba(30,27,75,.94) 100%)" }}
        onClick={() => setExShow(false)}>
        <div aria-hidden="true" className="nda-ex-rays" />
        <p className="font-pop relative z-10 text-[34px] font-black italic" style={{ color: "#fff", WebkitTextStroke: "2px #12081f", textShadow: "3px 3px 0 #12081f" }}>EX化！</p>
        {exArt && <img src={exArt} alt="" aria-hidden="true" draggable={false} className="nda-ex-card nda-ex-art-v1 relative z-10 mt-3 w-[min(68vw,300px)] rounded-2xl" style={{ aspectRatio: "3/4", objectFit: "cover", objectPosition: "50% 38%", border: "4px solid #12081f", boxShadow: "0 0 0 3px #fff, 0 18px 44px rgba(0,0,0,.5)" }} />}
        {/* nda-ex-label-v3-bright: 黒枠は背面だけ、前面は白＋金＋虹（黒く見せない） */}
        <p data-nda-ex-label="v3-bright" className="font-pop nda-ex-stamp relative z-10 -mt-9 text-[54px] font-black italic" style={{ letterSpacing: ".14em", lineHeight: 1 }}>
          <span aria-hidden="true" className="absolute left-0 top-0" style={{ color: "#12081f", WebkitTextStroke: "9px #12081f", textShadow: "3px 3px 0 rgba(10,6,24,.95)" }}>EX</span>
          <span aria-hidden="true" className="relative" style={{ background: "linear-gradient(100deg,#ffffff 0%,#fff3a6 22%,#ffd24d 42%,#ff9de2 62%,#7de7ff 82%,#ffffff 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", filter: "drop-shadow(0 0 6px rgba(255,220,90,.9))" }}>EX</span>
        </p>
        <p className="font-dot relative z-10 mt-2 text-[15px] font-black text-white" style={{ textShadow: "2px 2px 0 #12081f" }}>{card.name}</p>
        <p className="font-dot relative z-10 mt-4 text-[12px] font-bold text-white/85">タップでとじる</p>
      </div>, document.body);
  }
  if (species.endsWith("-ex") || exForm) {
    if (confirming) {
      return (
        <span className="mb-2 flex shrink-0 flex-wrap items-center gap-1">
          <button type="button" disabled={exRevert.isPending} onClick={() => exRevert.mutate()}
            aria-label={`${card.name}のEXを解除して元の仕様に戻す`}
            className="font-dot min-h-[44px] rounded-xl px-3 text-[13px] font-black text-[#1a1030]"
            style={{ background: "linear-gradient(180deg,#ffffff,#bae6fd)", border: "2px solid #1a1030", boxShadow: "0 3px 0 #1a1030" }}>
            {exRevert.isPending ? "解除中…" : "元の仕様に戻す"}
          </button>
          <button type="button" onClick={() => setConfirming(false)} aria-label="EX解除をやめる"
            className="font-dot min-h-[44px] rounded-xl px-2.5 text-[13px] font-black text-[#ffe9a8]"
            style={{ background: "rgba(16,23,54,0.92)", border: "1.5px solid rgba(244,201,47,0.6)" }}>やめる</button>
          {exRevert.isError && <span role="alert" className="font-dot w-full text-[12px] font-bold text-[#ffb3ab]">{(exRevert.error as Error).message}</span>}
        </span>
      );
    }
    return (
      <button type="button" onClick={() => setConfirming(true)}
        aria-label={`${card.name}のEXを解除する`}
        className="font-dot mb-2 min-h-[44px] shrink-0 rounded-xl px-4 text-[15px] font-black text-[#1a1030]"
        style={{ background: "linear-gradient(180deg,#ffffff,#bae6fd)", border: "2px solid #1a1030", boxShadow: "0 3px 0 #1a1030" }}>
        EX解除
      </button>
    );
  }
  if (!EX_POSSIBLE_SPECIES.has(species) && !exPossible) return null;
  if (confirming) {
    return (
      <span className="mb-2 flex shrink-0 flex-wrap items-center gap-1">
        <button type="button" disabled={exEvolve.isPending} onClick={() => exEvolve.mutate()}
          aria-label={`${card.name}を5000ジュエルでEX化する`}
          className="font-dot min-h-[44px] rounded-xl px-3 text-[13px] font-black text-[#1a1030]"
          style={{ background: "linear-gradient(90deg,#ff5a5a,#ffb84d,#ffe94d,#5aff8a,#4dc9ff,#8a5aff,#ff5ad2)", border: "2px solid #1a1030", boxShadow: "0 3px 0 #1a1030" }}>
          {exEvolve.isPending ? "EX化中…" : exUnlocked ? "無料でEX化！" : "5000ジュエルでEX化！"}
        </button>
        <button type="button" onClick={() => setConfirming(false)} aria-label="EX化をやめる"
          className="font-dot min-h-[44px] rounded-xl px-2.5 text-[13px] font-black text-[#ffe9a8]"
          style={{ background: "rgba(16,23,54,0.92)", border: "1.5px solid rgba(244,201,47,0.6)" }}>やめる</button>
        {exEvolve.isError && <span role="alert" className="font-dot w-full text-[12px] font-bold text-[#ffb3ab]">{(exEvolve.error as Error).message}</span>}
      </span>
    );
  }
  return (
    <button type="button" onClick={() => setConfirming(true)}
      aria-label={`${card.name}をEX化する（${exUnlocked ? "無料" : "5000ジュエル"}）`}
      className="font-dot mb-2 min-h-[44px] shrink-0 rounded-xl px-4 text-[15px] font-black text-[#1a1030]"
      style={{ background: "linear-gradient(90deg,#ff5a5a,#ffb84d,#ffe94d,#5aff8a,#4dc9ff,#8a5aff,#ff5ad2)", border: "2px solid #1a1030", boxShadow: "0 3px 0 #1a1030" }}>
      EX化
    </button>
  );
}

// nda-mycolle-entry-topright-v1: マイコレの入口はカード画面の
// 右上。生成済みマイコレ背景の小窓＋金羊皮紙ボタンで、
// 文字「マイコレ」が一目で読める形にする（タブの中に埋めない）。
function MyColleEntryButton({
  onClick,
  active = false,
}: {
  onClick: () => void;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={active ? "マイコレを閉じてカード一覧に戻る" : "マイコレを開く"}
      className="nda-mycolle-entry-topright-v1 nda-dot-entry-btn font-dot flex min-h-[46px] shrink-0 items-center gap-2 py-1 pl-1.5 pr-3 active:translate-y-[2px]"
      style={{
        background: active
          ? "linear-gradient(180deg,#ffe27a,#e8b81e)"
          : "linear-gradient(180deg,#fffaf0,#f3e5bd)",
        color: "#2a1c00",
        border: "2.5px solid #a87b14",
        boxShadow: "0 3px 0 #6e4f08, 0 10px 20px rgba(74,48,8,0.35), inset 0 1px 0 #fff",
      }}
    >
      <img
        src={mycolleEntryArt}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="h-[34px] w-[46px] shrink-0 object-cover" style={{ imageRendering: "pixelated", border: "2px solid #5a3a00" }}
      />
      <span className="whitespace-nowrap text-[16px] font-black leading-none">マイコレ</span>
      <span aria-hidden="true" className="text-[13px] font-black leading-none text-[#8a5a00]">
        {active ? "▴" : "▶"}
      </span>
    </button>
  );
}

// nda-paint-v1: ペイントの入口はマイコレの横。パレット風の
// ドット絵アイコン (絵文字なし) ＋金羊皮紙ボタン。
function PaintEntryButton({
  onClick,
  active = false,
}: {
  onClick: () => void;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={active ? "ペイントを閉じてカード一覧に戻る" : "ペイントを開く"}
      className="nda-paint-entry-v1 nda-dot-entry-btn font-dot flex min-h-[46px] shrink-0 items-center gap-2 py-1 pl-2 pr-3 active:translate-y-[2px]"
      style={{
        background: active
          ? "linear-gradient(180deg,#ffe27a,#e8b81e)"
          : "linear-gradient(180deg,#fffaf0,#f3e5bd)",
        color: "#2a1c00",
        border: "2.5px solid #a87b14",
        boxShadow: "0 3px 0 #6e4f08, 0 10px 20px rgba(74,48,8,0.35), inset 0 1px 0 #fff",
      }}
    >
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true" className="shrink-0" shapeRendering="crispEdges" style={{ imageRendering: "pixelated" }}>
        <circle cx="15" cy="17" r="12" fill="#f7ead0" stroke="#a87b14" strokeWidth="2" />
        <circle cx="10" cy="11" r="3.2" fill="#e60033" />
        <circle cx="18" cy="9" r="3.2" fill="#ffd21f" />
        <circle cx="23" cy="15" r="3.2" fill="#38bdf8" />
        <circle cx="9" cy="19" r="3.2" fill="#3ecf5a" />
        <circle cx="16" cy="23" r="3" fill="#9a5cf0" />
        <rect x="21" y="20" width="3" height="11" rx="1.5" transform="rotate(-38 22.5 25.5)" fill="#8a5a2b" stroke="#5a3d05" strokeWidth="0.8" />
        <path d="M27.5 30.5 L31 33 L27 33.4 Z" fill="#e60033" stroke="#8a0020" strokeWidth="0.7" />
      </svg>
      <span className="whitespace-nowrap text-[16px] font-black leading-none">ペイント</span>
      <span aria-hidden="true" className="text-[13px] font-black leading-none text-[#8a5a00]">
        {active ? "▴" : "▶"}
      </span>
    </button>
  );
}

// nda-trade-v1 (2026-12-29 未來指示): トレード入口はマイコレと
// ペイント（アート）の真ん中。ゲーム風シンプルドット
// (nda-simple-dot-v1): 白＋空色＋金、階段角、硬い段差影。
function TradeEntryButton({
  onClick,
  active = false,
}: {
  onClick: () => void;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={active ? "トレードを閉じてカード一覧に戻る" : "トレードを開く"}
      className="nda-trade-entry-v1 nda-dot-entry-btn font-dot flex min-h-[46px] shrink-0 items-center gap-2 py-1 pl-2 pr-3 active:translate-y-[2px]"
      style={{
        background: active
          ? "linear-gradient(180deg,#ffe97a 0 48%,#f4c92f 49% 100%)"
          : "linear-gradient(180deg,#ffffff 0 48%,#d6ecfd 49% 100%)",
        color: "#083a5c",
        border: "3px solid #14506e",
        boxShadow: "0 4px 0 #14506e, 4px 4px 0 rgba(10,50,80,0.3), inset 0 0 0 2px #fff",
      }}
    >
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true" className="shrink-0" shapeRendering="crispEdges" style={{ imageRendering: "pixelated" }}>
        <rect x="3" y="6" width="12" height="17" fill="#ffffff" stroke="#14506e" strokeWidth="2.5" />
        <rect x="6" y="9" width="6" height="6" fill="#7cc7ff" />
        <rect x="19" y="11" width="12" height="17" fill="#ffe97a" stroke="#8a5a00" strokeWidth="2.5" />
        <rect x="22" y="14" width="6" height="6" fill="#f4c92f" />
        <path d="M12 4h8v4h3l-5 5-5-5h3z" fill="#14506e" />
        <path d="M22 30h-8v-4h-3l5-5 5 5h-3z" fill="#8a5a00" />
      </svg>
      <span className="whitespace-nowrap text-[16px] font-black leading-none">トレード</span>
      <span aria-hidden="true" className="text-[13px] font-black leading-none text-[#14506e]">
        {active ? "▴" : "▶"}
      </span>
    </button>
  );
}

function CollectionView({
  cards,
  rentals = [],
  onSummon,
  openCard,
  openMyColle,
  openPaint,
  openTrade,
}: {
  cards: Card[];
  rentals?: Card[]; // nda-rental-200-v1 所持とは別枠
  onSummon?: () => void;
  // nda-paint-v1: カード画面のマイコレ横「ペイント」から来た合図。
  openPaint?: { nonce: number } | null;
  // nda-mycolle-entry-topright-v1: カード画面右上の「マイコレ」
  // から来た合図。nonceで同じ入口を何度でも開き直せる。
  openMyColle?: { nonce: number } | null;
  // nda-trade-hub-v1: カード画面（ハブ）のマイコレとペイントの
  // 真ん中のトレード入口から来た合図。
  openTrade?: { nonce: number; listingId?: number } | null; // nda-mystery-trade-v1
  // A card picked on the カード hub (recent strip / showcase):
  // open its detail straight away. The nonce lets the same
  // card be opened again after closing.
  openCard?: { id: number; nonce: number } | null;
}) {
  const queryClient = useQueryClient();
  const [detailId, setDetailId] = useState<number | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [albumTab, setAlbumTab] = useState<AlbumTab>(() =>
    cards.some((c) => c.classId !== "item") ? "monster" : "item", // nda-urlr-tab-remove-v1 UR・LRもモンスター
  );
  const [filter, setFilter] = useState<CardFilterState>(EMPTY_FILTER);
  const [page, setPage] = useState(0);
  const [favorites, setFavorites] = useState<ReadonlySet<number>>(() => loadFavorites());
  const toggleFavorite = (id: number) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      saveFavorites(next);
      return next;
    });
  };
  // Album density (nda-collection-pagesize-v1, 2026-12-29 未來指示):
  // 大きく9枚 / ふつう15枚 / たくさん30枚ずつページ閲覧。
  // 大きく2列・ふつう3列・たくさん5列(スマホ)で大きさの差を保つ。
  const [density, setDensity] = useState<"large" | "normal" | "many">(() => {
    try {
      const v = window.localStorage.getItem("nda-album-density");
      return v === "large" || v === "many" ? v : "normal";
    } catch {
      return "normal";
    }
  });
  const pickDensity = (d: "large" | "normal" | "many") => {
    setDensity(d);
    setPage(0);
    albumScrollRef.current?.scrollTo({ left: 0 });
    try {
      window.localStorage.setItem("nda-album-density", d);
    } catch {
      // Density just won't persist.
    }
  };
  const pageSize = density === "large" ? 9 : density === "many" ? 30 : 15;
  const gridClass =
    density === "large"
      ? "grid w-full shrink-0 grid-cols-2 gap-2.5 px-0.5 sm:grid-cols-3"
      : density === "many"
        ? "grid w-full shrink-0 grid-cols-5 gap-1.5 px-0.5 sm:grid-cols-6"
        : "grid w-full shrink-0 grid-cols-3 gap-2 px-0.5 sm:grid-cols-5 lg:grid-cols-5";
  // Phone card detail: the panel lives BELOW the card and
  // opens/closes from a toggle (player request 2026-12-11),
  // so the card itself gets the width. Desktop keeps the
  // detail open on the right as before.
  const [detailOpen, setDetailOpen] = useState(false);
  const albumScrollRef = useRef<HTMLDivElement>(null);
  const scrollAlbum = (dir: 1 | -1) => {
    const el = albumScrollRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  };
  const [copied, setCopied] = useState(false);
  const [formCard, setFormCard] = useState<Fighter | null>(null);
  const [preview, setPreview] = useState(false);
  const [, setShowDetail] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [saveOpen, setSaveOpen] = useState(false);
  const [saveJob, setSaveJob] = useState<{ bare: boolean; n: number } | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [savePreviewUrl, setSavePreviewUrl] = useState<string | null>(null);
  const saveCaptureRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setPreview(false);
    setFormCard(null);
    setShowDetail(false);
    setShareOpen(false);
    setSaveOpen(false);
    setSaveError(null);
    setSavePreviewUrl(null);
    setConfirmDelete(false);
    setCopied(false);
  }, [detailId]);

  // While a card detail is open the background must not move:
  // lock page scroll behind the modal.
  useEffect(() => {
    if (detailId == null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [detailId]);

  useEffect(() => {
    if (openMyColle) {
      setAlbumTab("mycolle");
      setPage(0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openMyColle?.nonce]);

  useEffect(() => {
    if (openPaint) {
      setAlbumTab("paint");
      setPage(0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openPaint?.nonce]);

  useEffect(() => {
    if (openTrade) {
      setAlbumTab("trade");
      setPage(0);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openTrade?.nonce]);

  useEffect(() => {
    if (openCard) setDetailId(openCard.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openCard?.nonce]);
  // nda-card-art-preload-v1: コレクションは表示ページを最優先、
  // 前後ページを次、その先のページを後回しで先読み・デコードする。
  // 詳細を開いている間は前後のカードも温めて、めくった瞬間に出す。
  useEffect(() => {
    if (albumTab === "mycolle" || albumTab === "paint" || cards.length === 0) return;
    const tabFiltered =
      albumTab === "rental"
        ? rentals
        : albumTab === "item"
          ? cards.filter((c) => c.classId === "item")
          : cards.filter((c) => c.classId !== "item"); // nda-urlr-tab-remove-v1 UR・LRもモンスター
    const list = applyCardFilter(filterActiveCount(filter) > 0 && albumTab !== "rental" ? cards : tabFiltered, filter, favorites);
    const pages = Math.max(1, Math.ceil(list.length / pageSize));
    const cur = Math.min(page, pages - 1);
    const pageSrcs = (pi: number) =>
      list.slice(pi * pageSize, (pi + 1) * pageSize).map((c) => cardArtSrc(c));
    preloadCardArts(pageSrcs(cur), 0);
    preloadCardArts(pageSrcs(cur + 1), 1);
    preloadCardArts(pageSrcs(cur - 1), 1);
    preloadCardArts(pageSrcs(cur + 2), 2);
    if (detailId != null) {
      const di = list.findIndex((c) => c.id === detailId);
      if (di >= 0) {
        preloadCardArts([cardArtSrc(list[di]!)], 0);
        preloadCardArts(
          [list[(di + 1) % list.length], list[(di - 1 + list.length) % list.length]].map(
            (c) => (c ? cardArtSrc(c) : null),
          ),
          1,
        );
      }
    }
  }, [cards, albumTab, filter, favorites, page, pageSize, detailId]);

  // PNG save: the chosen card face is rendered once off-screen
  // in CardView's `still` mode (full face for UIあり, the bare
  // illustration face for UIなし) and rasterised with
  // html-to-image into a PNG blob. On phones
  // a download link does nothing inside most app webviews, so
  // the blob goes through the share sheet first — its
  // 「画像を保存」 is the route into the photo library on both
  // iPhone and Android — and only falls back to a plain
  // download where file sharing is unavailable.
  useEffect(() => {
    if (!saveJob) return;
    let cancelled = false;
    void (async () => {
      try {
        await document.fonts.ready.catch(() => undefined);
        const node = saveCaptureRef.current;
        if (!node || cancelled) return;
        // nda-save-art-v2: 保存PNGでカード枠だけ出て中の
        // イラストが空っぽになる／保存自体が失敗する問題の修正。
        // 原因は主に3つ: (1) 絵が jsDelivr / Worker の別オリジン
        // WebP で、html-to-image がクローン時に取り直す fetch が
        // 失敗すると無言で絵だけ落ちる。(2) data URL 化しても
        // WebP のままだと iOS Safari の SVG foreignObject 内で
        // 描かれないことがある。(3) フォント埋め込みが巨大な
        // CSS を丸ごと抱えて失敗・タイムアウトする。
        // 対策: 全画像（img と CSS 背景）を fetch→blob→canvas で
        // PNG data URL に変換してから撮る。PNG なら Safari でも
        // 確実に描かれ、blob 経由なので canvas も汚染されない。
        const toPngDataUrl = async (src: string): Promise<string | null> => {
          try {
            let blob: Blob;
            if (src.startsWith("data:")) {
              blob = await (await fetch(src)).blob();
            } else {
              const res = await fetch(src, { mode: "cors" });
              if (!res.ok) return null;
              blob = await res.blob();
            }
            const objUrl = URL.createObjectURL(blob);
            try {
              const bmp = await new Promise<HTMLImageElement>((res2, rej) => {
                const im = new Image();
                im.onload = () => res2(im);
                im.onerror = () => rej(new Error("image decode failed"));
                im.src = objUrl;
              });
              const scale = Math.min(1, 800 / Math.max(bmp.naturalWidth, 1));
              const canvas = document.createElement("canvas");
              canvas.width = Math.max(1, Math.round(bmp.naturalWidth * scale));
              canvas.height = Math.max(1, Math.round(bmp.naturalHeight * scale));
              const ctx2d = canvas.getContext("2d");
              if (!ctx2d) return null;
              ctx2d.drawImage(bmp, 0, 0, canvas.width, canvas.height);
              return canvas.toDataURL("image/png");
            } finally {
              URL.revokeObjectURL(objUrl);
            }
          } catch {
            return null;
          }
        };
        const imgs = Array.from(node.querySelectorAll("img"));
        // Wait for load (with timeout; a broken image also
        // reports complete, so check naturalWidth too).
        await Promise.all(
          imgs.map((img) =>
            img.complete && img.naturalWidth > 0
              ? Promise.resolve()
              : new Promise<void>((res) => {
                  const done = () => res();
                  img.addEventListener("load", done, { once: true });
                  img.addEventListener("error", done, { once: true });
                  window.setTimeout(done, 8000);
                }),
          ),
        );
        if (cancelled) return;
        let artInlined = 0;
        await Promise.all(
          imgs.map(async (img) => {
            const src = img.currentSrc || img.src;
            if (!src) return;
            const png = await toPngDataUrl(src);
            if (png) {
              img.removeAttribute("srcset");
              img.src = png;
              artInlined += 1;
              await img.decode().catch(() => undefined);
            }
          }),
        );
        // CSS background images (frame plates etc.) get the
        // same PNG treatment; a failed background fetch must
        // not take the whole save down with it.
        const bgEls = Array.from(node.querySelectorAll<HTMLElement>("*"));
        await Promise.all(
          bgEls.map(async (el) => {
            const bg = getComputedStyle(el).backgroundImage;
            if (!bg || !bg.includes("url(")) return;
            const urls = Array.from(bg.matchAll(/url\(["']?([^"')]+)["']?\)/g)).map((m) => m[1]);
            let next = bg;
            for (const u of urls) {
              if (u.startsWith("data:image/png")) continue;
              const png = await toPngDataUrl(u);
              if (png) next = next.split(u).join(png);
            }
            if (next !== bg) el.style.backgroundImage = next;
          }),
        );
        for (const img of imgs) {
          img.style.opacity = "1";
          img.style.transition = "none";
        }
        // nda-save-art-v3: html-to-image のクローンではアニメーションが
        // 初期フレーム（opacity:0）から始まり、枠だけ残って中身が
        // 真っ暗になる。撮る前に全要素のアニメを止めて不透明にする。
        for (const el of Array.from(node.querySelectorAll<HTMLElement>("*"))) {
          el.style.animation = "none";
          el.style.transition = "none";
          if (getComputedStyle(el).opacity === "0") el.style.opacity = "1";
        }
        await new Promise((r) => setTimeout(r, 150));
        if (cancelled) return;
        // skipFonts: embedding every @font-face makes the SVG
        // huge and is the usual toBlob failure on phones; the
        // already-loaded page fonts still render in the clone.
        // Retry at lower pixel ratios instead of failing outright.
        let blob: Blob | null = null;
        let lastError: unknown = null;
        for (const ratio of [2, 1.5, 1]) {
          try {
            blob = await (await import("html-to-image")).toBlob(node, {
              pixelRatio: ratio,
              skipFonts: true,
              cacheBust: false,
              imagePlaceholder:
                "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AAwMCAO+ip1sAAAAASUVORK5CYII=",
            });
            if (blob && blob.size > 8000) break;
            lastError = new Error("png too small");
            blob = null;
          } catch (e) {
            lastError = e;
            blob = null;
          }
        }
        if (cancelled) return;
        if (!blob) {
          throw new Error(
            `PNG作成に失敗（絵${artInlined}枚取込済み${lastError instanceof Error ? ` / ${lastError.message}` : ""}）`,
          );
        }
        const filename = `${detail?.name ?? "カード"}${saveJob.bare ? "-イラスト" : ""}.png`;
        const file = new File([blob], filename, { type: "image/png" });
        const nav = navigator as Navigator & {
          canShare?: (data: { files: File[] }) => boolean;
          share?: (data: { files: File[] }) => Promise<void>;
        };
        if (nav.share && nav.canShare && nav.canShare({ files: [file] })) {
          try {
            await nav.share({ files: [file] });
            return;
          } catch (e) {
            if ((e as Error)?.name === "AbortError") return;
            // Share sheet can refuse after the long rasterise
            // (user activation expired on iOS). Fall through to
            // download + on-screen preview for long-press save.
          }
        }
        if (cancelled) return;
        const objUrl = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.download = filename;
        a.href = objUrl;
        document.body.appendChild(a);
        a.click();
        a.remove();
        // Phones often ignore download links; always leave the
        // finished PNG on screen so long-press → 「画像を保存」
        // works as the guaranteed route.
        if (window.matchMedia?.("(pointer: coarse)").matches) {
          setSavePreviewUrl(objUrl);
        } else {
          window.setTimeout(() => URL.revokeObjectURL(objUrl), 10000);
        }
      } catch (e) {
        if (!cancelled) {
          setSaveError(
            e instanceof Error ? e.message : "保存に失敗しました",
          );
        }
      } finally {
        if (!cancelled) setSaveJob(null);
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [saveJob]);

  // Share text carries the card's exchange code, so anyone who
  // receives it can summon the same card via コードガチャ.
  function shareText(card: Card): string {
    const code = encodeCardCode(card as unknown as Fighter);
    return `【ネームドットアリーナ】${card.epithet} ${card.name}（HP${card.hp}）のカードを手に入れた！\nコードガチャでゲット：${code}`;
  }

  async function shareNative(card: Card) {
    const text = shareText(card);
    if (navigator.share) {
      try {
        await navigator.share({ title: "ネームドットアリーナ", text });
      } catch {
        // share sheet dismissed; nothing to do
      }
    } else {
      await copyCardCode(card);
    }
  }

  // Copy the card's exchange code (the same NC1. text its QR
  // carries) so it can be pasted into コードガチャ elsewhere.
  async function copyCardCode(card: Card) {
    const text = encodeCardCode(card as unknown as Fighter);
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
        // clipboard unavailable; nothing more to try
      }
      document.body.removeChild(ta);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }
  const detailBase = cards.find((c) => c.id === detailId) ?? rentals.find((c) => c.id === detailId) ?? null; // nda-rental-200-v1
  const detail = detailBase ? withForm(detailBase, formCard) : null;

  // Opening a card that has no stored illustration yet (an older
  // summon, or one whose first generation did not finish) makes
  // it now — once per card per session — and the query refresh
  // swaps the picture in when it lands. Fixed characters carry
  // built-in scene art instead of a stored illustration.
  const artGen = useMutation({
    // The real generated illustration, awaited to completion
    // in every build (real-art.ts) — never a stand-in. On
    // success the stored picture hydrates into the list.
    mutationFn: async (card: Card) => await ensureIllustration(card),
    onSuccess: () => {
      void queryClient.invalidateQueries();
    },
  });
  const artTriedRef = useRef<Set<number>>(new Set());
  useEffect(() => {
    if (!detail || detail.artUrl || isRentalCard(detail)) return; // nda-rental-200-v1 レンタル絵生成・所持化しない
    const species = (detail.appearance as Appearance).species ?? "";
    if (species && FULL_CARD_ART[species]) return;
    if (detail.classId === "item" && ITEM_ART[detail.name]) return;
    if (artTriedRef.current.has(detail.id)) return;
    artTriedRef.current.add(detail.id);
    artGen.mutate(detail);
  }, [detail]);

  const del = useMutation({
    mutationFn: async (id: number) => await api.deleteCard({ id }),
    onSuccess: () => {
      setDetailId(null);
      setConfirmDelete(false);
      void queryClient.invalidateQueries();
    },
  });

  if (cards.length === 0 && rentals.length === 0) {
    if (albumTab === "mycolle" || albumTab === "paint" || albumTab === "trade") {
      return (
        <div className="mx-auto w-full max-w-4xl px-4 pt-3">
          <div className="nda-album-entry-row mb-2.5 flex flex-wrap justify-end gap-2">
            <MyColleEntryButton
              active={albumTab === "mycolle"}
              onClick={() => setAlbumTab(albumTab === "mycolle" ? "monster" : "mycolle")}
            />
            <TradeEntryButton
              active={albumTab === "trade"}
              onClick={() => setAlbumTab(albumTab === "trade" ? "monster" : "trade")}
            />
            <PaintEntryButton
              active={albumTab === "paint"}
              onClick={() => setAlbumTab(albumTab === "paint" ? "monster" : "paint")}
            />
          </div>
          <div className="nda-paint-host -mx-4">
            {albumTab === "paint" ? (
              <Suspense fallback={null}><PaintView cards={cards} /></Suspense>
            ) : albumTab === "trade" ? (
              <Suspense fallback={null}><TradeView key={openTrade?.nonce ?? 0} cards={cards} initialResultListingId={openTrade?.listingId ?? null} /></Suspense>
            ) : (
              <Suspense fallback={null}><MyColleView cards={cards} /></Suspense>
            )}
          </div>
        </div>
      );
    }
    return (
      <div className="mx-auto w-full max-w-4xl px-4 pb-8 pt-3 text-center">
        <div className="nda-album-entry-row mb-2.5 flex flex-wrap justify-end gap-2">
          <MyColleEntryButton onClick={() => setAlbumTab("mycolle")} />
          <TradeEntryButton onClick={() => setAlbumTab("trade")} />
          <PaintEntryButton onClick={() => setAlbumTab("paint")} />
        </div>
        <p className="font-dot text-[20px] text-[#5a3d05]" style={{ textShadow: "0 1.5px 0 #fff" }}>コレクションはまだ空っぽ</p>
        <p className="mt-2 text-[14px] font-bold leading-relaxed text-[#6b4d12]">
          名前を呼んでガチャすると、その名前のカードがここに集まっていく。
          まずは10枚集めてみよう！
        </p>
        <div className="mt-5 text-left">
          <MilestoneBar count={0} />
        </div>
        {onSummon && (
          <button
            type="button"
            onClick={onSummon}
            className="dot-summon-btn mt-6"
            aria-label="ガチャ画面へ行く"
          >
            <span aria-hidden="true" className="dot-summon-spark" />
            <span>ガチャしに行く</span>
            <span aria-hidden="true" className="dot-summon-spark dot-summon-spark--gold" />
          </button>
        )}
      </div>
    );
  }

  const tabFiltered =
    albumTab === "rental"
      ? rentals
      : albumTab === "item"
        ? cards.filter((c) => c.classId === "item")
        : cards.filter((c) => c.classId !== "item"); // nda-urlr-tab-remove-v1 UR・LRもモンスター
  const tabCounts: Record<AlbumTab, number> = {
    mycolle: 0,
    paint: 0, // nda-paint-v1
    trade: 0, // nda-trade-v1
    monster: cards.filter((c) => c.classId !== "item").length, // nda-urlr-tab-remove-v1
    item: cards.filter((c) => c.classId === "item").length,
    rental: rentals.length,
  };
  // Every rarity tier the player holds, rarest first: each
  // chip is also a one-tap filter, so the haul summary and
  // the hunt for a tier are the same control.
  const rarityCounts = ["lr", "legend", "ultra", "sr", "rare", "normal"]
    .map((key) => ({ key, label: RARITY_LABEL[key] ?? key, n: cards.filter((c) => c.rarity === key).length }))
    .filter((r) => r.n > 0);
  // The three newest cards wear a 新着 stamp in the album.
  const newestIds = new Set([...cards].sort((a, b) => b.id - a.id).slice(0, 3).map((c) => c.id));
  const favCount = cards.filter((c) => favorites.has(c.id)).length;
  // Any active sort/filter condition looks across every
  // collected card, whichever album tab is open, so a card
  // can always be found; with no condition the album tabs
  // rule as before. Sorting applies either way.
  const searching = filterActiveCount(filter) > 0;
  const filtered = applyCardFilter(searching && albumTab !== "rental" ? cards : tabFiltered, filter, favorites);
  const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const applyFilter = (f: CardFilterState) => {
    setFilter(f);
    setPage(0);
    albumScrollRef.current?.scrollTo({ left: 0 });
  };
  const clearFilter = () => applyFilter({ ...EMPTY_FILTER, sort: filter.sort, dir: filter.dir });
  const safePage = Math.min(page, pageCount - 1);

  const albumTabs: { id: AlbumTab; label: string }[] = [
    { id: "monster", label: "モンスター" },
    { id: "item", label: "SP" },
    { id: "rental", label: "レンタル" }, // nda-rental-tab-unify-v1 他タブと同じく常設
    // マイコレはタブではなく右上入口が正
    // (nda-mycolle-entry-topright-v1)。
  ];

  // Detail browsing: 前のカード / 次のカード walks the list
  // the player is looking at (the filtered album, or the
  // whole collection when opened from the hub), wrapping at
  // both ends so flipping through the haul never dead-ends.
  const detailList = filtered.some((c) => c.id === detailId) ? filtered : [...cards, ...rentals];
  const detailIndex = detailList.findIndex((c) => c.id === detailId);
  const stepDetail = (dir: 1 | -1) => {
    if (detailIndex < 0 || detailList.length < 2) return;
    const next = detailList[(detailIndex + dir + detailList.length) % detailList.length];
    if (next) setDetailId(next.id);
  };

  return (
    <div className="nda-collection-pop mx-auto w-full max-w-4xl px-4 pb-6 pt-3">
      {/* nda-mycolle-entry-topright-v1: 右上入口。マイコレ中は
          押すとカード一覧へ戻る。 */}
      <div className="nda-album-entry-row mb-2.5 flex flex-wrap justify-end gap-2">
        <MyColleEntryButton
          active={albumTab === "mycolle"}
          onClick={() => {
            setAlbumTab(albumTab === "mycolle" ? "monster" : "mycolle");
            setPage(0);
            albumScrollRef.current?.scrollTo({ left: 0 });
          }}
        />
        <TradeEntryButton
          active={albumTab === "trade"}
          onClick={() => {
            setAlbumTab(albumTab === "trade" ? "monster" : "trade");
            setPage(0);
            albumScrollRef.current?.scrollTo({ left: 0 });
          }}
        />
        <PaintEntryButton
          active={albumTab === "paint"}
          onClick={() => {
            setAlbumTab(albumTab === "paint" ? "monster" : "paint");
            setPage(0);
            albumScrollRef.current?.scrollTo({ left: 0 });
          }}
        />
      </div>
      {albumTab !== "mycolle" && albumTab !== "paint" && albumTab !== "trade" && (<>
      {/* Collection header: the haul at a glance, the next
          milestone to chase, rarity chips that double as
          filters. */}
      <section
        aria-label="コレクションの進み具合"
        className="mb-3 rounded-2xl px-3.5 py-3"
        style={{
          background:
            "radial-gradient(rgba(138,106,36,0.10) 1px, transparent 1.4px) 0 0 / 9px 9px, radial-gradient(120% 100% at 50% -20%, rgba(255,215,106,0.5), transparent 60%), linear-gradient(180deg,#fffaf0,#f7ead0 58%,#ecd9a8)",
          border: "2.5px solid #a87b14",
          boxShadow: "0 4px 0 #6e4f08, 0 16px 30px rgba(74,48,8,0.4), inset 0 2px 0 #fff",
        }}
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className="font-dot rounded-full px-3 py-1 text-[14px]"
            style={{
              color: "#2a1c00",
              background: "linear-gradient(180deg,#ffe98a,#f4c92f)",
              boxShadow: "0 2px 8px rgba(244,201,47,0.45), inset 0 1px 0 rgba(255,255,255,0.7)",
            }}
          >
            全{cards.length}枚
          </span>
          {rarityCounts.map((r) => {
            const on = filter.rarities.includes(r.key);
            return (
              <button
                key={r.key}
                type="button"
                aria-pressed={on}
                aria-label={`${r.label}のカード${r.n}枚だけ表示`}
                onClick={() =>
                  applyFilter({
                    ...filter,
                    rarities: on ? filter.rarities.filter((x) => x !== r.key) : [...filter.rarities, r.key],
                  })
                }
                className="font-dot min-h-[30px] rounded-full px-2.5 py-1 text-[12px]"
                style={{
                  color: "#0a0f24",
                  background: RARITY_COLOR[r.key] ?? "#8d99b8",
                  opacity: on || filter.rarities.length === 0 ? 1 : 0.45,
                  outline: on ? "2px solid #8a5a00" : "none",
                  outlineOffset: 1,
                  boxShadow: `0 0 10px ${RARITY_COLOR[r.key] ?? "#8d99b8"}88, inset 0 1px 0 rgba(255,255,255,0.55)`,
                  fontWeight: on ? 800 : 400,
                }}
              >
                <span className="inline-flex items-center gap-1">
                  <RarityBadgeImg rarity={r.key} size={30} />{/* nda-rarity-big-v1 */}
                  {r.n}
                </span>
              </button>
            );
          })}
          <span className="ml-auto font-dot text-[12px] text-[#7a5a1e]">
            {safePage + 1} / {pageCount} ページ
          </span>
        </div>
        <div className="mt-2.5">
          <MilestoneBar count={cards.length} />
        </div>
        {/* nda-no-element-bar-v1 (2026-12-29 未來指示): 属性n/18・まだ無いバーは削除。属性の絞り込みは下の絞り込みにある */}
      </section>
      <CardFilterBar
        cards={cards}
        value={filter}
        resultCount={filtered.length}
        onChange={applyFilter}
      />
      {/* Quick controls: the sorts and views a big collection
          needs every visit, without opening the filter panel. */}
      <div className="nda-collection-quick mb-3 flex flex-wrap items-center gap-1.5" aria-label="並び替えと表示">
        {(
          [
            { id: "new", label: "新着順", dir: -1 },
            { id: "rarity", label: "レア順", dir: -1 },
            { id: "hp", label: "HP順", dir: -1 },
            { id: "name", label: "名前順", dir: 1 },
          ] as const
        ).map((o) => {
          const on = filter.sort === o.id;
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={on}
              aria-label={`${o.label}に並び替える`}
              onClick={() => applyFilter({ ...filter, sort: o.id, dir: o.dir })}
              className="nda-quick-parchment font-dot min-h-[34px] rounded-full px-3 text-[12.5px]"
              style={{
                background: on ? "linear-gradient(180deg,#ffe27a,#e8b81e)" : "linear-gradient(180deg,#fffdf4,#f3e5bd)",
                color: on ? "#2a1c00" : "#5a3d05",
                border: `1.5px solid ${on ? "#a87b14" : "#b98d2f"}`,
                boxShadow: on ? "0 2px 0 rgba(110,79,8,0.8), inset 0 1px 0 #fff" : "0 1.5px 0 rgba(110,79,8,0.55), inset 0 1px 0 #fff",
                fontWeight: on ? 800 : 400,
              }}
            >
              {o.label}
            </button>
          );
        })}
        <button
          type="button"
          aria-pressed={filter.favOnly}
          aria-label={`お気に入り${favCount}枚だけ表示`}
          onClick={() => applyFilter({ ...filter, favOnly: !filter.favOnly })}
          className="font-dot min-h-[34px] rounded-full px-3 text-[12.5px]"
          style={{
            background: filter.favOnly ? "linear-gradient(180deg,#ffe27a,#e8b81e)" : "linear-gradient(180deg,#fffdf4,#f3e5bd)",
            color: "#5a3d05",
            border: `1px solid ${filter.favOnly ? "#f4c92f" : "#8a6d1f"}`,
            fontWeight: filter.favOnly ? 800 : 400,
          }}
        >
          ★ お気に入り {favCount}
        </button>
        <span className="ml-auto flex items-center gap-1" role="group" aria-label="カードの表示サイズ">
          {(
            [
              { id: "large", label: "大きく" },
              { id: "normal", label: "ふつう" },
              { id: "many", label: "たくさん" },
            ] as const
          ).map((d) => (
            <button
              key={d.id}
              type="button"
              aria-pressed={density === d.id}
              aria-label={`カードを${d.label}表示`}
              onClick={() => pickDensity(d.id)}
              className="font-dot min-h-[34px] rounded-lg px-2 text-[12px]"
              style={{
                background: density === d.id ? "linear-gradient(180deg,#ffe27a,#e8b81e)" : "rgba(255,250,240,0.65)",
                color: density === d.id ? "#2a1c00" : "#7a5a1e",
                border: `1.5px solid ${density === d.id ? "#a87b14" : "#c9a84c"}`,
                fontWeight: density === d.id ? 800 : 400,
              }}
            >
              {d.label}
            </button>
          ))}
        </span>
      </div>
      {searching && (
        <div
          className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl px-3 py-2"
          style={{ background: "rgba(244,201,47,0.12)", border: "1px solid rgba(244,201,47,0.55)" }}
          role="status"
        >
          <span className="font-dot text-[12.5px] font-bold text-[#5a3d05]">
            全カードから絞り込み中：{filtered.length}枚
          </span>
          <button
            type="button"
            onClick={clearFilter}
            className="font-dot min-h-[32px] rounded-full px-3 text-[12.5px] font-bold"
            style={{ background: "#f4c92f", color: "#2a1c00" }}
          >
            絞り込みを解除
          </button>
        </div>
      )}
      </>)}
      {/* album category tabs
          nda-mycolle-clean-top-v1: マイコレ中はモンスター/
          SPタブを残さない（透明UIの残り対策）。 */}
      {albumTab !== "mycolle" && albumTab !== "paint" && albumTab !== "trade" && (
      <div className="nda-album-tabs flex items-end gap-1 px-1" role="tablist" aria-label="アルバムの分類">
        {albumTabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            data-tab={t.id}
            aria-selected={albumTab === t.id}
            onClick={() => {
              setAlbumTab(t.id);
              setPage(0);
              albumScrollRef.current?.scrollTo({ left: 0 });
            }}
            className={`nda-album-tab min-h-[44px] flex-1 font-dot text-[15px]${albumTab === t.id ? " nda-album-tab--on" : ""}`}
            style={{
              background:
                albumTab === t.id
                  ? "linear-gradient(180deg,#e8c33a,#b8860b)"
                  : "linear-gradient(180deg,#5a4a26,#3d3016)",
              color: albumTab === t.id ? "#2a1c00" : "#cbbd97",
              border: "1px solid #8a6d1f",
              borderBottom: "none",
            }}
          >
            {t.label}
            {t.id !== "mycolle" && (<span
              className="ml-1.5 rounded-full px-1.5 py-0.5 align-middle font-dot text-[11px]"
              style={{
                background: albumTab === t.id ? "rgba(42,28,0,0.22)" : "rgba(232,195,58,0.20)",
                color: albumTab === t.id ? "#2a1c00" : "#e8d9a8",
              }}
            >
              {tabCounts[t.id]}
            </span>)}
          </button>
        ))}
      </div>

      )}
      {albumTab === "mycolle" ? (
        <div className="-mx-4 mt-2">
          <Suspense fallback={null}><MyColleView cards={cards} onOpenCard={(id) => setDetailId(id)} /></Suspense>
        </div>
      ) : albumTab === "paint" ? (
        <div className="nda-paint-host -mx-4 mt-2">
          <Suspense fallback={null}><PaintView cards={cards} /></Suspense>
        </div>
      ) : albumTab === "trade" ? (
        <div className="-mx-4 mt-2">
          <Suspense fallback={null}><TradeView key={openTrade?.nonce ?? 0} cards={cards} initialResultListingId={openTrade?.listingId ?? null} /></Suspense>
        </div>
      ) : (<>
      {/* open book */}
      <div
        className="relative rounded-b-2xl rounded-tr-2xl p-2"
        style={{
          background: "linear-gradient(160deg,#8a6a2c,#54390f 55%,#3d2708)",
          border: "1px solid #a8842f",
          boxShadow:
            "0 14px 34px rgba(0,0,0,0.6), 0 0 22px rgba(244,201,47,0.16), inset 0 1px 0 rgba(255,235,170,0.55), inset 0 -3px 0 rgba(0,0,0,0.4)",
        }}
      >
        {/* gold corner ornaments on the cover */}
        {([0, 1, 2, 3] as const).map((i) => (
          <span
            key={i}
            aria-hidden="true"
            className="pointer-events-none absolute"
            style={{
              zIndex: 2,
              width: 16,
              height: 16,
              top: i < 2 ? 3 : undefined,
              bottom: i >= 2 ? 3 : undefined,
              left: i % 2 === 0 ? 3 : undefined,
              right: i % 2 === 1 ? 3 : undefined,
              borderTop: i < 2 ? "3px solid #f4c92f" : undefined,
              borderBottom: i >= 2 ? "3px solid #f4c92f" : undefined,
              borderLeft: i % 2 === 0 ? "3px solid #f4c92f" : undefined,
              borderRight: i % 2 === 1 ? "3px solid #f4c92f" : undefined,
              borderTopLeftRadius: i === 0 ? 8 : undefined,
              borderTopRightRadius: i === 1 ? 8 : undefined,
              borderBottomLeftRadius: i === 2 ? 8 : undefined,
              borderBottomRightRadius: i === 3 ? 8 : undefined,
              filter: "drop-shadow(0 0 4px rgba(244,201,47,0.6))",
            }}
          />
        ))}
        {/* sparkles drifting over the open pages */}
        {([
          [6, 12], [22, 68], [38, 22], [55, 80], [70, 14], [86, 58], [93, 30], [48, 44],
        ] as const).map(([x, y], i) => (
          <span
            key={i}
            aria-hidden="true"
            className="pointer-events-none absolute"
            style={{
              zIndex: 2,
              left: `${x}%`,
              top: `${y}%`,
              width: 5,
              height: 5,
              background: "#fff3b0",
              transform: "rotate(45deg)",
              boxShadow: "0 0 7px rgba(244,201,47,0.95)",
              animation: `twinkle ${2.2 + (i % 3) * 0.7}s ease-in-out ${i * 0.4}s infinite`,
            }}
          />
        ))}
        <div
          className="relative rounded-xl px-2 py-3 sm:px-3"
          style={{
            background:
              "linear-gradient(90deg,#e6d3a3 0%,#f7ecd2 46%,#d9c491 50%,#f7ecd2 54%,#e6d3a3 100%)",
            boxShadow: "inset 0 0 24px rgba(120,85,20,0.35)",
            minHeight: 300,
          }}
        >
          {filtered.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-[14px] font-bold text-[#8a6d3a]">
                {filter.favOnly
                  ? "お気に入りはまだない。カード詳細の★で付けられる"
                  : searching
                    ? "条件に合うカードがない"
                    : "この分類はまだ空っぽ。上のタブで切り替えてみよう"}
              </p>
              {searching && (
                <button
                  type="button"
                  onClick={clearFilter}
                  className="font-dot mt-4 min-h-[40px] rounded-full px-5 text-[13px] font-bold text-white"
                  style={{ background: "linear-gradient(180deg,#4da33f,#2e6b24)", border: "2px solid #1d4716" }}
                >
                  絞り込みを解除して全部見る
                </button>
              )}
            </div>
          ) : (
            <div
              ref={albumScrollRef}
              onScroll={(e) => {
                const el = e.currentTarget;
                if (el.clientWidth > 0) {
                  setPage(Math.round(el.scrollLeft / el.clientWidth));
                }
              }}
              className="nda-album-scroll flex overflow-x-auto pb-1"
              style={{ scrollSnapType: "x mandatory", scrollbarWidth: "none" }}
            >
              {Array.from({ length: pageCount }, (_, pi) => {
                // Only the open page and its neighbours render
                // real tiles: a 300-card album would otherwise
                // mount every illustration at once and crawl on
                // phones. Far pages keep their shape with empty
                // 5:7 slots so paging geometry never shifts.
                const near = Math.abs(pi - safePage) <= 1;
                const pageCards = filtered.slice(pi * pageSize, (pi + 1) * pageSize);
                return (
              <div
                key={pi}
                className={gridClass}
                style={{ scrollSnapAlign: "start" }}
                aria-hidden={!near}
              >
              {near
                ? pageCards.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  aria-label={`${c.name}の詳細を見る${favorites.has(c.id) ? "（お気に入り）" : ""}${newestIds.has(c.id) ? "（新着）" : ""}`}
                  onClick={() => {
                    setDetailId(c.id);
                    setConfirmDelete(false);
                    setCopied(false);
                  }}
                  className="relative block w-full transition-transform duration-150 active:scale-95"
                >
                  <CardTile fighter={c} artPriority={pi === safePage ? "high" : "low"} />
                  {isRentalCard(c) && (<span aria-hidden="true" className="font-dot absolute left-1 top-1 z-20 rounded px-1.5 py-px text-[10px] font-black text-white" style={{ background: "#0369a1", border: "1.5px solid #7dd3fc" }}>レンタル</span>)}
                  {newestIds.has(c.id) && (
                    <span
                      aria-hidden="true"
                      className="font-dot absolute left-1/2 top-1 z-20 -translate-x-1/2 rounded-b-md px-1.5 py-px text-[9px] font-bold"
                      style={{
                        background: "linear-gradient(100deg,#f4532a,#f4c92f)",
                        color: "#1a0f2e",
                        border: "1.5px solid #0b0f22",
                        boxShadow: "2px 2px 0 rgba(0,0,0,0.45)",
                      }}
                    >
                      新着
                    </span>
                  )}
                  {favorites.has(c.id) && (
                    <span
                      aria-hidden="true"
                      className="absolute right-1 top-1 z-20 flex h-5 w-5 items-center justify-center rounded-full text-[11px]"
                      style={{
                        background: "linear-gradient(180deg,#ffe98a,#f4c92f)",
                        color: "#7a5200",
                        border: "1.5px solid #0b0f22",
                        boxShadow: "0 2px 6px rgba(0,0,0,0.45), 0 0 8px rgba(244,201,47,0.7)",
                      }}
                    >
                      ★
                    </span>
                  )}
                </button>
                  ))
                : pageCards.map((c) => (
                    <span key={c.id} aria-hidden="true" className="block w-full" style={{ aspectRatio: "5 / 7" }} />
                  ))}
              {/* nda-collection-page-fill-v1: 最終ページ等で
                  1〜2枚だけ陣取って見えないよう、空き枠で
                  ページの形をそろえる。 */}
              {Array.from({ length: Math.max(0, pageSize - pageCards.length) }, (_, i) => (
                <span key={`empty-${i}`} aria-hidden="true" className="nda-album-empty-slot block w-full" style={{ aspectRatio: "5 / 7" }} />
              ))}
              </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="nda-collection-pager flex items-center justify-center gap-2 pt-2">
          <button
            type="button"
            aria-label="前のページ"
            disabled={safePage <= 0}
            onClick={() => scrollAlbum(-1)}
            className="flex h-9 w-11 items-center justify-center rounded-lg disabled:opacity-30"
            style={{
              background: "linear-gradient(180deg,#4da33f,#2e6b24)",
              border: "2px solid #1d4716",
              boxShadow: "0 3px 8px rgba(0,0,0,0.4)",
            }}
          >
            <span className="nda-pixel-arrow nda-pixel-arrow--left" aria-hidden="true" />
          </button>
          <span className="nda-collection-page-count font-dot whitespace-nowrap text-[15px] font-black text-[#2a1c00]">
            {safePage + 1} / {pageCount} ページ
          </span>
          {pageCount > 1 && pageCount <= 10 && (
            <span className="flex max-w-[46vw] flex-wrap items-center justify-center gap-1" aria-hidden="true">
              {Array.from({ length: pageCount }, (_, i) => (
                <span
                  key={i}
                  className="rounded-full transition-all duration-200"
                  style={{
                    width: i === safePage ? 14 : 5,
                    height: 5,
                    background: i === safePage ? "#f4c92f" : "rgba(232,217,168,0.35)",
                    boxShadow: i === safePage ? "0 0 8px rgba(244,201,47,0.9)" : undefined,
                  }}
                />
              ))}
            </span>
          )}
          {pageCount > 10 && (
            <select
              aria-label="ページを選ぶ"
              value={safePage}
              onChange={(e) => {
                const target = Number(e.target.value);
                const el = albumScrollRef.current;
                if (el) el.scrollTo({ left: target * el.clientWidth, behavior: "smooth" });
                setPage(target);
              }}
              className="font-dot min-h-[36px] rounded-lg px-2 text-[13px]"
              style={{ background: "#101736", color: "#e8d9a8", border: "1px solid #8a6d1f" }}
            >
              {Array.from({ length: pageCount }, (_, i) => (
                <option key={i} value={i}>
                  {i + 1}ページ
                </option>
              ))}
            </select>
          )}
          <span className="nda-collection-total font-dot whitespace-nowrap text-[13px] font-black text-[#2a1c00]">{filtered.length}枚</span>
          <button
            type="button"
            aria-label="次のページ"
            disabled={safePage >= pageCount - 1}
            onClick={() => scrollAlbum(1)}
            className="flex h-9 w-11 items-center justify-center rounded-lg disabled:opacity-30"
            style={{
              background: "linear-gradient(180deg,#4da33f,#2e6b24)",
              border: "2px solid #1d4716",
              boxShadow: "0 3px 8px rgba(0,0,0,0.4)",
            }}
          >
            <span className="nda-pixel-arrow nda-pixel-arrow--right" aria-hidden="true" />
          </button>
        </div>
      </div>
      </>)}

      {saveJob && detail && (
        <div
          aria-hidden="true"
          className="nda-save-capture"
          style={{ position: "fixed", left: 0, top: 0, width: 400, pointerEvents: "none", zIndex: -1, background: "#fff" }}
        >
          <div ref={saveCaptureRef}>
            {/* still: the capture face is a flat front-only sheet.
                Capturing the live card instead would bake its
                3D flip back face — mirrored — over the front. */}
            <CardView fighter={detail} bare={saveJob.bare} still wins={detail.wins} losses={detail.losses} />
          </div>
        </div>
      )}

      {detail && (
        <div
          className="collection-detail-overlay fixed inset-0 z-40 flex items-end justify-center bg-black/70 p-2 shell-pb-4 sm:items-center sm:p-4"
          role="dialog"
          aria-label={`${detail.name}の詳細`}
          onClick={() => setDetailId(null)}
        >
          <div
            className="collection-detail-scroll h-[calc(calc(var(--app-h,_100dvh)_*_0.94)_-_var(--shell-bottom,0px))] w-full max-w-[1420px] overflow-y-auto px-2 py-2"
            onClick={(e) => {
              if (e.target === e.currentTarget) setDetailId(null);
              else e.stopPropagation();
            }}
          >
            {/* Desktop: card left, detail open on the right.
                Phone: card big on top, detail below it behind
                an open/close toggle. Menu UI below, centred. */}
            <DetailHeading label="カード詳細" />
            <div className="detail-layout flex flex-col items-stretch gap-3 sm:flex-row sm:items-start">
            <div className={preview ? "detail-cardcol mx-auto w-full" : "detail-cardcol mx-auto w-full shrink-0 sm:mx-0"}>
              <CardView
                tight
                bare={preview}
                startFused={preview && hasFusionPreview(detailBase ?? detail)}
                onFormChange={setFormCard}
                fighter={detailBase ?? detail}
                wins={detail.wins}
                losses={detail.losses}
                artPending={!detail.artUrl && !(detail.appearance as Appearance).species}
                artPendingFailed={!artGen.isPending && artGen.isError}
              />
              {!artGen.isPending && artGen.isError && !detail.artUrl && (
                <button
                  type="button"
                  onClick={() => {
                    artTriedRef.current.delete(detail.id);
                    artGen.mutate(detail);
                  }}
                  className="dot-chip-btn nda-art-retry-parchment mt-2 min-h-[42px] w-full rounded-xl text-[14px] font-bold text-[#5a3d05]"
                >
                  イラストをもう一度生成する
                </button>
              )}
            </div>
            {!preview && (
            <div className="min-w-0 flex-1">
            <div className="flex items-start gap-2">
            <button
              type="button"
              onClick={() => setDetailOpen((o) => !o)}
              aria-expanded={detailOpen}
              aria-label={detailOpen ? `${detail.name}の詳細を閉じる` : `${detail.name}の詳細を開く`}
              className="font-dot mb-2 flex min-h-[44px] flex-1 items-center justify-between rounded-xl px-4 text-[14px] text-[#ffe9a8] sm:hidden"
              style={{ background: "rgba(16,23,54,0.92)", border: "1.5px solid rgba(244,201,47,0.6)" }}
            >
              <span>{detail.name}の詳細</span>
              <span aria-hidden="true">{detailOpen ? "閉じる ▴" : "開く ▾"}</span>
            </button>
            {!isRentalCard(detail) && <ExEvolveButton card={detail} />}
            </div>
            <div className={detailOpen ? "block sm:block" : "hidden sm:block"}>
            {detail.classId === "item" && (
              <div className="excite-panel mt-2 text-left" style={{ animationDelay: "0.02s" }}>
                {/* SPカードの詳細は名前と効果だけ
                    (player fix 2026-12-09): an item is not a
                    fighter, so no epithet, no 属性, no
                    HP/こうげき/すばやさ, no わざ and no
                    アビリティ ever render here. */}
                <p
                  className="font-pop"
                  style={{
                    fontSize: 21,
                    lineHeight: 1.35,
                    background: "linear-gradient(90deg,#fff6c4 0%,#ffd94d 45%,#f4a92f 75%,#ffe95e 100%)",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    color: "transparent",
                    filter: "drop-shadow(0 2px 0 rgba(60,35,0,0.9))",
                  }}
                >
                  <SkillRubyName name={detail.name} cardName />
                </p>
                <div className="mt-3">
                  <p className="text-[12px] font-bold text-[#8fa876]">効果</p>
                  <p className="font-dot mt-0.5 text-[15px] font-bold" style={{ color: "#b5e048" }}>
                    {itemEffectFor(detail.name, detail.rarity).label}
                  </p>
                  <p className="mt-0.5 text-[13px] leading-relaxed text-[#e8f2d8]">
                    <StatusText text={itemEffectFor(detail.name, detail.rarity).desc} />
                  </p>
                </div>
              </div>
            )}
            {detail.classId !== "item" && (
              <SummonCardDetail
                card={detail}
                meta={`No.${detail.serial}${detail.wins > 0 || detail.losses > 0 ? `　${detail.wins}勝${detail.losses}敗` : ""}${favorites.has(detail.id) ? "　★お気に入り" : ""}`}
              />
            )}
            </div>
            </div>
            )}
            </div>
            {!preview && detailList.length > 1 && (
              <div className="mx-auto mt-3 flex w-full max-w-md items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepDetail(-1)}
                  aria-label="前のカードを見る"
                  className="font-dot min-h-[44px] flex-1 rounded-xl text-[13.5px] text-[#5a3d05]"
                  style={{ background: "linear-gradient(180deg,#fffdf2,#f7ead0 58%,#ecd9a8)", border: "2px solid #b98d2f", boxShadow: "0 3px 0 rgba(110,79,8,.85), inset 0 1px 0 #fff", textShadow: "0 1px 0 #fff" }}
                >
                  ◀ 前のカード
                </button>
                <span className="font-dot shrink-0 rounded-full border border-[#b98d2f] bg-[#fffaf0] px-2 py-1 text-[12px] text-[#7a5a10]" aria-label={`${detailList.length}枚中${detailIndex + 1}枚目`}>
                  {detailIndex + 1} / {detailList.length}
                </span>
                <button
                  type="button"
                  onClick={() => stepDetail(1)}
                  aria-label="次のカードを見る"
                  className="font-dot min-h-[44px] flex-1 rounded-xl text-[13.5px] text-[#5a3d05]"
                  style={{ background: "linear-gradient(180deg,#fffdf2,#f7ead0 58%,#ecd9a8)", border: "2px solid #b98d2f", boxShadow: "0 3px 0 rgba(110,79,8,.85), inset 0 1px 0 #fff", textShadow: "0 1px 0 #fff" }}
                >
                  次のカード ▶
                </button>
              </div>
            )}
            {preview ? (
            <div className="mx-auto w-full max-w-md">
              <button
                type="button"
                onClick={() => setPreview(false)}
                className="collection-detail-close excite-btn excite-btn--close mt-3 w-full"
              >
                <span>プレビューを閉じる</span>
              </button>
            </div>
            ) : (
            <div className="nda-detail-actions mx-auto w-full max-w-md">
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => setSaveOpen((v) => !v)}
                className="excite-btn excite-btn--save flex-1"
                style={{ animationDelay: "0s, 0s, 0.05s" }}
              >
                <span aria-hidden="true" className="excite-spark" />
                <span>保存</span>
                <span aria-hidden="true" className="excite-spark excite-spark--gold" />
              </button>
              {isRentalCard(detail) ? (
                <span className="font-dot flex flex-1 items-center justify-center rounded-xl text-[14px] font-black text-white" style={{ background: "#0369a1", border: "2px solid #7dd3fc" }}>レンタル</span>
              ) : confirmDelete ? (
                <button
                  type="button"
                  onClick={() => del.mutate(detail.id)}
                  disabled={del.isPending}
                  className="excite-btn excite-btn--delete excite-btn--delete-armed flex-1"
                >
                  <span aria-hidden="true" className="excite-spark" />
                  <span>本当に削除する</span>
                  <span aria-hidden="true" className="excite-spark excite-spark--gold" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="excite-btn excite-btn--delete flex-1"
                  style={{ animationDelay: "0s, 0s, 0.1s" }}
                >
                  <span aria-hidden="true" className="excite-spark" />
                  <span>削除</span>
                  <span aria-hidden="true" className="excite-spark excite-spark--gold" />
                </button>
              )}
            </div>
            {saveOpen && (
              <div className="excite-panel mt-2" style={{ animationDelay: "0.02s" }}>
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={saveJob !== null}
                    onClick={() => { setSaveError(null); setSavePreviewUrl(null); setSaveJob({ bare: false, n: Date.now() }); }}
                    className="excite-btn excite-btn--sub flex-1"
                    style={{ background: "linear-gradient(180deg,#f5a83d,#e8862a 55%,#b85e10) padding-box" }}
                  >
                    <span>UIありで保存</span>
                  </button>
                  <button
                    type="button"
                    disabled={saveJob !== null}
                    onClick={() => { setSaveError(null); setSavePreviewUrl(null); setSaveJob({ bare: true, n: Date.now() }); }}
                    className="excite-btn excite-btn--sub flex-1"
                    style={{ background: "linear-gradient(180deg,#3cb371,#2a7d4f 55%,#1c5c39) padding-box" }}
                  >
                    <span>UIなしで保存</span>
                  </button>
                </div>
                <p className="pt-2 text-center text-[12px] font-bold text-[#5a3d05]">スマホでは共有メニューの「画像を保存」で写真フォルダに入ります</p>
                {saveJob !== null && (
                  <p className="pt-2 text-center font-dot text-[14px] text-[#a83226]">PNGを作成しています…</p>
                )}
                {saveError && (
                  <p className="pt-2 text-center text-[13px] font-bold text-[#b91c1c]">保存に失敗しました（{saveError}）。もう一度お試しください。</p>
                )}
                {savePreviewUrl && (
                  <div className="pt-2 text-center">
                    <img src={savePreviewUrl} alt="保存用カード画像" className="mx-auto w-40 rounded-lg shadow" />
                    <p className="pt-1 text-[12px] font-bold text-[#5a3d05]">画像を長押しして「画像を保存」でも保存できます</p>
                  </div>
                )}
              </div>
            )}
            <div className="mt-2 flex gap-2">
              {!isRentalCard(detail) && (<button
                type="button"
                onClick={() => void copyCardCode(detail)}
                className={`excite-btn flex-1 ${copied ? "excite-btn--copied" : "excite-btn--copy"}`}
                style={{ animationDelay: "0s, 0s, 0.15s" }}
              >
                <span aria-hidden="true" className="excite-spark" />
                <span>{copied ? "コピーした！" : "コードをコピー"}</span>
                <span aria-hidden="true" className="excite-spark excite-spark--gold" />
              </button>)}
              <button
                type="button"
                onClick={() => setPreview(true)}
                aria-label={`${detail.name}のプレビューを見る`}
                className="excite-btn flex-1"
                style={{
                  animationDelay: "0s, 0s, 0.18s",
                  background: "linear-gradient(180deg,#9a5cf0,#6d28c9 55%,#4a1d7a)",
                  color: "#fff",
                }}
              >
                <span aria-hidden="true" className="excite-spark" />
                <span>プレビュー</span>
                <span aria-hidden="true" className="excite-spark excite-spark--pink" />
              </button>
            </div>
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                onClick={() => toggleFavorite(detail.id)}
                aria-pressed={favorites.has(detail.id)}
                aria-label={favorites.has(detail.id) ? `${detail.name}をお気に入りから外す` : `${detail.name}をお気に入りにする`}
                className="excite-btn flex-1"
                style={{
                  animationDelay: "0s, 0s, 0.19s",
                  background: favorites.has(detail.id)
                    ? "linear-gradient(180deg,#ffe98a,#f4c92f 55%,#d9a91f)"
                    : "linear-gradient(180deg,#fffdf2,#f7ead0 58%,#ecd9a8)",
                  color: favorites.has(detail.id) ? "#2a1c00" : "#7a5a10",
                }}
              >
                <span>{favorites.has(detail.id) ? "★ お気に入り中" : "☆ お気に入り"}</span>
              </button>
              {!isRentalCard(detail) && (<button
                type="button"
                onClick={() => setShareOpen((v) => !v)}
                className="excite-btn excite-btn--share flex-1"
                style={{ animationDelay: "0s, 0s, 0.2s, 0s" }}
              >
                <span aria-hidden="true" className="excite-spark" />
                <span>シェア</span>
                <span aria-hidden="true" className="excite-spark excite-spark--pink" />
              </button>)}
            </div>
            {shareOpen && !isRentalCard(detail) && (
              <div className="excite-panel mt-2" style={{ animationDelay: "0.02s" }}>
                <div className="flex gap-2">
                <button
                  type="button"
                  aria-label="Xアプリでシェア"
                  onClick={() =>
                    openViaApp(
                      `twitter://post?message=${encodeURIComponent(shareText(detail))}`,
                      `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText(detail))}`,
                    )
                  }
                  className="excite-btn excite-btn--sub flex-1"
                  style={{ background: "linear-gradient(180deg,#3a3a3a,#000 60%,#000) padding-box" }}
                >
                  <span>X</span>
                </button>
                <button
                  type="button"
                  aria-label="LINEアプリでシェア"
                  onClick={() =>
                    openViaApp(
                      `line://msg/text/${encodeURIComponent(shareText(detail))}`,
                      `https://line.me/R/msg/text/?${encodeURIComponent(shareText(detail))}`,
                    )
                  }
                  className="excite-btn excite-btn--sub flex-1"
                  style={{ background: "linear-gradient(180deg,#2ee06f,#06c755 55%,#04963f) padding-box" }}
                >
                  <span>LINE</span>
                </button>
                <button
                  type="button"
                  onClick={() => void shareNative(detail)}
                  className="excite-btn excite-btn--sub flex-1"
                  style={{ background: "linear-gradient(180deg,#33477f,#1d2c5c 55%,#101a3d) padding-box, repeating-linear-gradient(90deg,#7d8db0 0 10px,#fff 10px 20px,transparent 20px 30px) border-box" }}
                >
                  <span>共有</span>
                </button>
                </div>
              </div>
            )}
            <button
              type="button"
              onClick={() => setDetailId(null)}
              className="collection-detail-close excite-btn excite-btn--close mt-3 w-full"
            >
              <span>閉じる</span>
            </button>
            </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ---- デッキ編成 -------------------------------------------------
// A dedicated deck-building screen (it used to jump straight
// into the battle deployment picker): decks are built ahead of
// time, carry a name, and are created from the ＋新規作成
// button. A deck is up to three monster cards plus up to three
// item cards; the battle screen can deploy a saved deck as-is.
type Deck = ApiResponse<typeof api, "listDecks">["decks"][number];

function DeckThumb({ card, size = 52 }: { card: Card | undefined; size?: number | "full" }) {
  // A miniature proper card (5:7), never a square icon.
  // "full" fills its frame so deck slots can be big and
  // readable (2026-12-17: left monsters / right items).
  if (!card) {
    return (
      <span
        className="relative flex shrink-0 items-center justify-center overflow-hidden rounded-lg"
        style={{
          width: size === "full" ? "100%" : size,
          aspectRatio: "5 / 7",
          background: "rgba(16,23,54,0.6)",
          border: "2px dashed #3d4c78",
        }}
      >
        <span aria-hidden="true" className="font-dot flex flex-col items-center gap-1 text-[#5f7099]">
          <span className="text-[28px] leading-none">＋</span>
          <span className="text-[11px] font-bold">空き</span>
        </span>
      </span>
    );
  }
  return (
    <span className="block shrink-0" style={{ width: size === "full" ? "100%" : size }}>
      <CardTile fighter={card} />
    </span>
  );
}

// Quick-remove minus pinned to a deck slot's top-right
// corner (2026-12-17): one tap takes the card out.
function DeckRemoveButton({ name, onRemove }: { name: string; onRemove: () => void }) {
  return (
    <button
      type="button"
      aria-label={`${name}をデッキから外す`}
      onClick={(e) => { e.stopPropagation(); onRemove(); }}
      className="absolute -right-1.5 -top-1.5 z-10 flex h-9 w-9 items-center justify-center rounded-full font-dot text-[20px] font-bold leading-none transition-transform duration-150 active:scale-90"
      style={{
        background: "linear-gradient(180deg,#e84a4a,#b01e1e)",
        color: "#fff",
        border: "2px solid #ffb0a0",
        boxShadow: "0 3px 10px rgba(0,0,0,0.55)",
      }}
    >
      −
    </button>
  );
}

function DeckView({
  cards,
  rentals = [],
  onBattleDeck,
}: {
  cards: Card[];
  rentals?: Card[]; // nda-rental-200-v1
  onBattleDeck: (deck: Deck) => void;
}) {
  const queryClient = useQueryClient();
  const decksQuery = useQuery({ queryKey: ["decks"], queryFn: () => api.listDecks({}) });
  const decks = decksQuery.data?.decks ?? [];
  const byId = new Map([...cards, ...rentals].map((c) => [c.id, c] as const)); // nda-rental-200-v1
  const [editing, setEditing] = useState<{
    id?: number;
    name: string;
    cardIds: number[];
    itemIds: number[];
  } | null>(null);
  // nda-edit-nav-hide-v1: 編集中は下部ナビを隠し、候補が
  // 透明ナビに重なって誤タップで画面が切り替わり未保存の
  // 編集が消える事故を防ぐ（theme.css body[data-nda-editing]）。
  useEffect(() => {
    if (!editing) return;
    document.body.dataset.ndaEditing = "1";
    return () => { delete document.body.dataset.ndaEditing; };
  }, [editing]);
  const [pickTab, setPickTab] = useState<"monster" | "item" | "rental">("monster"); // nda-urlr-tab-remove-v1 UR・LRはモンスターへ
  const [filter, setFilter] = useState<CardFilterState>(EMPTY_FILTER);
  const [notice, setNotice] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  // The card whose full detail is open while building: tapping
  // a card in the picker shows its whole face (stats, skills,
  // ability) before deciding, with the add/remove action
  // right there in the dialog.
  const [detailCard, setDetailCard] = useState<Card | null>(null);
  // nda-deck-detail-collection-v1: デッキ一覧で開いた場合は
  // そのデッキへの追加／外す、編集中に開いた場合は編集中
  // デッキへの追加／外す。表示はコレクション詳細と同型。
  const [detailDeckId, setDetailDeckId] = useState<number | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  // nda-card-art-preload-v1: 保存デッキのメンバー絵は表示分に次ぐ
  // 優先度で先読みする（デッキ一覧・バトル出撃で待たせない）。
  useEffect(() => {
    const ids = new Set(decks.flatMap((d) => [...d.cardIds, ...d.itemIds]));
    preloadCardArts(
      [...cards, ...rentals].filter((c) => ids.has(c.id)).map((c) => cardArtSrc(c)),
      1,
    );
  }, [decks, cards, rentals]);
  const [formCard, setFormCard] = useState<Fighter | null>(null);
  const openDeckDetail = (card: Card, deckId: number | null) => {
    setFormCard(null);
    setDetailOpen(false);
    setNotice(null);
    setDetailDeckId(deckId);
    setDetailCard(card);
  };
  const closeDeckDetail = () => { setDetailCard(null); setDetailDeckId(null); setFormCard(null); };
  // コレクション詳細と同じく、開いている間は背景を止める。
  useEffect(() => {
    if (!detailCard) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = prev; };
  }, [detailCard]);
  const [saveError, setSaveError] = useState<string | null>(null);
  // Card-set演出: the just-added card pops into its slot
  // with a flash ring (keyed remount replays the animation).
  const [lastSet, setLastSet] = useState<{ id: number; n: number } | null>(null);

  const save = useMutation({
    mutationFn: async (d: { id?: number; name: string; cardIds: number[]; itemIds: number[] }) =>
      await api.saveDeck(d),
    onSuccess: () => {
      emitTut("deck-saved");
      setEditing(null);
      setSaveError(null);
      void queryClient.invalidateQueries({ queryKey: ["decks"] });
    },
    onError: (e) => setSaveError(e instanceof Error ? e.message : "保存に失敗しました"),
  });
  const del = useMutation({
    mutationFn: async (id: number) => await api.deleteDeck({ id }),
    onSuccess: () => {
      setConfirmDeleteId(null);
      void queryClient.invalidateQueries({ queryKey: ["decks"] });
    },
  });

  // おまかせ編成: auto-build and save a fresh deck in
  // one tap (2026-12-12).
  function omakaseCreate() {
    const built = omakaseDeck(cards);
    if (built.cardIds.length === 0) {
      setNotice("モンスターカードがない");
      return;
    }
    save.mutate({
      name: `おまかせデッキ${decks.filter((d) => d.name.startsWith("おまかせ")).length + 1}`,
      cardIds: built.cardIds,
      itemIds: built.itemIds,
    });
  }
  function startNew() {
    emitTut("deck-new");
    setNotice(null);
    setSaveError(null);
    setPickTab("monster");
    setEditing({ name: `デッキ${decks.length + 1}`, cardIds: [], itemIds: [] });
  }
  function startEdit(deck: Deck) {
    setNotice(null);
    setSaveError(null);
    setPickTab("monster");
    setEditing({ id: deck.id, name: deck.name, cardIds: [...deck.cardIds], itemIds: [...deck.itemIds] });
  }

  // Deployment rules: every monster counts as one card,
  // LR included (nda-lr-one-slot-v2); at most one LR.
  function toggleMonster(id: number) {
    if (!editing) return;
    const isLr = (cid: number) => byId.get(cid)?.rarity === "lr";
    const weightOf = (_cid: number) => 1;
    if (editing.cardIds.includes(id)) {
      setNotice(null);
      setEditing({ ...editing, cardIds: editing.cardIds.filter((x) => x !== id) });
      return;
    }
    // nda-lr-one-slot-v2: LRも1枚分（他2枚と編成可・LRは1枚まで）
    if (isLr(id) && editing.cardIds.some((x) => isLr(x))) {
      setNotice("LRカードはデッキに1枚まで");
      return;
    }
    const base = editing.cardIds;
    const weight = base.reduce((a, x) => a + weightOf(x), 0);
    if (weight + weightOf(id) > 3) {
      setNotice("モンスターは最大3枚まで");
      return;
    }
    setNotice(null);
    setLastSet({ id, n: Date.now() });
    emitTut("deck-monster-added");
    setEditing({ ...editing, cardIds: [...base, id] });
  }
  function toggleItem(id: number) {
    if (!editing) return;
    if (editing.itemIds.includes(id)) {
      setEditing({ ...editing, itemIds: editing.itemIds.filter((x) => x !== id) });
    } else if (editing.itemIds.length >= 3) {
      setNotice("SPカードは最大3枚まで");
    } else {
      setNotice(null);
      setLastSet({ id, n: Date.now() });
      emitTut("deck-item-added");
      setEditing({ ...editing, itemIds: [...editing.itemIds, id] });
    }
  }

  // nda-deck-detail-collection-v1 (2026-12-25): デッキ編成で
  // カードをタップした時はコレクションで出るのと同じ詳細
  // （大きなカード＋右／下の詳細＋スマホの開閉）で出す。
  // 違いは下のボタンだけ: デッキに追加／デッキから外すと
  // 閉じるのみ。プレビュー・保存・削除・コピー・お気に入り・
  // シェア・前後移動などコレクション要素は一切付けない。
  const renderDeckDetail = () => {
    if (!detailCard) return null;
    const detail = detailCard;
    const listDeck = detailDeckId != null ? decks.find((d) => d.id === detailDeckId) : undefined;
    const inDeck = listDeck
      ? (detail.classId === "item" ? listDeck.itemIds : listDeck.cardIds).includes(detail.id)
      : editing
        ? (detail.classId === "item" ? editing.itemIds : editing.cardIds).includes(detail.id)
        : false;
    const toggleFromDetail = () => {
      if (listDeck) {
        // 一覧から開いた分はその場で保存し、ボタンは追加／
        // 外すに切り替わる（閉じずに取り消せる）。
        const isItem = detail.classId === "item";
        const ids = isItem ? listDeck.itemIds : listDeck.cardIds;
        if (!inDeck) {
          if (isItem && ids.length >= 3) { setNotice("SPカードは最大3枚まで"); return; }
          if (!isItem && ids.length >= 3) { setNotice("モンスターは最大3枚まで"); return; }
          if (!isItem && detail.rarity === "lr" && listDeck.cardIds.some((x) => byId.get(x)?.rarity === "lr")) {
            setNotice("LRカードはデッキに1枚まで"); return;
          }
        }
        setNotice(null);
        save.mutate({
          id: listDeck.id,
          name: listDeck.name,
          cardIds: isItem ? listDeck.cardIds : inDeck ? listDeck.cardIds.filter((x) => x !== detail.id) : [...listDeck.cardIds, detail.id],
          itemIds: isItem ? (inDeck ? listDeck.itemIds.filter((x) => x !== detail.id) : [...listDeck.itemIds, detail.id]) : listDeck.itemIds,
        });
        return;
      }
      if (detail.classId === "item") toggleItem(detail.id);
      else toggleMonster(detail.id);
      // 追加／外すの結果（満員・LR制限の知らせ含む）を
      // この画面で見せ、閉じるのはプレイヤーに任せる。
    };
    return (
      <div
        className="collection-detail-overlay fixed inset-0 z-[70] flex items-end justify-center bg-black/70 p-2 shell-pb-4 sm:items-center sm:p-4"
        role="dialog"
        aria-label={`${detail.name}の詳細`}
        onClick={closeDeckDetail}
      >
        <div
          className="collection-detail-scroll h-[calc(calc(var(--app-h,_100dvh)_*_0.94)_-_var(--shell-bottom,0px))] w-full max-w-[1420px] overflow-y-auto px-2 py-2"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeDeckDetail();
            else e.stopPropagation();
          }}
        >
          <DetailHeading label="カード詳細" />
          <div className="detail-layout flex flex-col items-stretch gap-3 sm:flex-row sm:items-start">
            <div className="detail-cardcol mx-auto w-full shrink-0 sm:mx-0">
              <CardView
                tight
                onFormChange={setFormCard}
                fighter={detail}
                wins={detail.wins}
                losses={detail.losses}
                artPending={!detail.artUrl && !(detail.appearance as Appearance).species}
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-start gap-2">
              <button
                type="button"
                onClick={() => setDetailOpen((o) => !o)}
                aria-expanded={detailOpen}
                aria-label={detailOpen ? `${detail.name}の詳細を閉じる` : `${detail.name}の詳細を開く`}
                className="font-dot mb-2 flex min-h-[44px] flex-1 items-center justify-between rounded-xl px-4 text-[14px] text-[#ffe9a8] sm:hidden"
                style={{ background: "rgba(16,23,54,0.92)", border: "1.5px solid rgba(244,201,47,0.6)" }}
              >
                <span>{detail.name}の詳細</span>
                <span aria-hidden="true">{detailOpen ? "閉じる ▴" : "開く ▾"}</span>
              </button>
              <ExEvolveButton card={detail} />
              </div>
              <div className={detailOpen ? "block sm:block" : "hidden sm:block"}>
                {detail.classId === "item" ? (
                  <div className="excite-panel mt-2 text-left" style={{ animationDelay: "0.02s" }}>
                    <p
                      className="font-pop"
                      style={{
                        fontSize: 21,
                        lineHeight: 1.35,
                        background: "linear-gradient(90deg,#fff6c4 0%,#ffd94d 45%,#f4a92f 75%,#ffe95e 100%)",
                        WebkitBackgroundClip: "text",
                        backgroundClip: "text",
                        color: "transparent",
                        filter: "drop-shadow(0 2px 0 rgba(60,35,0,0.9))",
                      }}
                    >
                      <SkillRubyName name={detail.name} cardName />
                    </p>
                    <div className="mt-3">
                      <p className="text-[12px] font-bold text-[#8fa876]">効果</p>
                      <p className="font-dot mt-0.5 text-[15px] font-bold" style={{ color: "#b5e048" }}>
                        {itemEffectFor(detail.name, detail.rarity).label}
                      </p>
                      <p className="mt-0.5 text-[13px] leading-relaxed text-[#e8f2d8]">
                        <StatusText text={itemEffectFor(detail.name, detail.rarity).desc} />
                      </p>
                    </div>
                  </div>
                ) : (
                  <SummonCardDetail
                    card={withForm(detail, formCard)}
                    meta={`No.${detail.serial}${detail.wins > 0 || detail.losses > 0 ? `　${detail.wins}勝${detail.losses}敗` : ""}`}
                  />
                )}
              </div>
            </div>
          </div>
          <div className="mx-auto w-full max-w-md">
            {notice && (
              <p role="status" className="col-span-full mt-3 rounded-xl px-3 py-2 text-center text-[13px] font-bold text-[#7a2d08]" style={{ background: "linear-gradient(180deg,#fff3d6,#ffe3a8)", border: "2px solid #d9a91f" }}>{notice}</p>
            )}
            <button
              type="button"
              aria-pressed={inDeck}
              disabled={save.isPending}
              data-nda-tut={detail.classId === "item" ? "deck-add-item" : "deck-add-monster"}
              onClick={toggleFromDetail}
              className="col-span-full mt-3 block min-h-[54px] w-full rounded-2xl font-dot text-[16px] font-bold disabled:opacity-50"
              style={
                inDeck
                  ? { background: "linear-gradient(180deg,#a83a4a,#7a1f2e)", color: "#ffe3e3", border: "2px solid #e88a9a", boxShadow: "0 4px 0 #4a0f18, 0 10px 22px rgba(0,0,0,0.45)" }
                  : { background: "linear-gradient(180deg,#3ecf8a,#1d9e5f)", color: "#06281a", border: "2px solid #8affc9", boxShadow: "0 4px 0 #0d5c36, 0 10px 22px rgba(0,0,0,0.45)" }
              }
            >
              {inDeck ? "デッキから外す" : "デッキに追加"}
            </button>
            <button
              type="button"
              data-nda-tut="deck-detail-close"
              onClick={closeDeckDetail}
              className="collection-detail-close excite-btn excite-btn--close mt-2 w-full"
            >
              <span>閉じる</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  if (!editing) {
    return (
      <div className="deck-edit-screen px-4 pb-6 pt-2">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-dot text-[20px] font-black text-[#4a3200]" style={{ textShadow: "0 1px 0 #fff8e0, 0 0 8px rgba(255,248,224,0.9)" }}>デッキ編成</h2>
          <span className="font-dot rounded-full px-2.5 py-1 text-[12px] font-bold text-[#5a3d05]" style={{ background: "linear-gradient(180deg,#fffaf0,#f3e5bd)", border: "2px solid #b98d2f" }}>{decks.length}デッキ</span>
        </div>
        <p className="mt-0.5 text-[12px] font-bold text-[#5a3d05]" style={{ textShadow: "0 1px 0 #fff8e0, 0 0 8px rgba(255,248,224,0.9)" }}>
          バトルの前にデッキを組んでおける。出撃選択でそのまま使える。
        </p>
        <button
          type="button"
          onClick={startNew}
          data-nda-tut="deck-new"
          aria-label="新しいデッキを作成する"
          className="mt-3 flex min-h-[64px] w-full items-center justify-center gap-2 rounded-2xl font-dot text-[17px] font-bold"
          style={{
            background: "linear-gradient(180deg,#fff6d8 0%,#ffe98a 55%,#f4c92f 100%)",
            border: "3px solid #a87b14",
            color: "#4a3200",
            boxShadow: "0 4px 0 #6e4f08, 0 10px 22px rgba(74,48,8,0.35), inset 0 1.5px 0 #fff",
          }}
        >
          <span aria-hidden="true" className="text-[24px] leading-none">＋</span>
          新規作成
        </button>
        <button
          type="button"
          onClick={omakaseCreate}
          disabled={save.isPending}
          aria-label="おまかせ編成でデッキを作る"
          className="font-dot mt-2 flex min-h-[56px] w-full items-center justify-center gap-2 rounded-2xl text-[16px] font-bold text-white transition-transform duration-150 active:scale-95 disabled:opacity-50"
          style={{
            background: "linear-gradient(120deg,#7a3ab0,#3a6ad8 55%,#2a9db0)",
            border: "2px solid #b5a1ff",
            boxShadow: "0 0 18px rgba(122,58,176,0.55), inset 0 1px 0 rgba(255,255,255,0.4)",
            textShadow: "0 2px 0 rgba(0,0,0,0.5)",
          }}
        >
          ★ おまかせ編成 ★
        </button>
        {decksQuery.isPending && (
          <p className="nda-loading-note mt-6 text-center text-[15px]">読み込み中…少し待ってね</p>
        )}
        {!decksQuery.isPending && decks.length === 0 && (
          <p className="mx-auto mt-6 max-w-[420px] rounded-2xl px-4 py-4 text-center text-[13px] font-bold leading-relaxed text-[#5a3d05]" style={{ background: "linear-gradient(180deg,#fffaf0,#f3e5bd)", border: "2px solid #b98d2f", boxShadow: "0 3px 0 #6e4f08" }}>
            ないよ
            <br />
            「＋新規作成」から最初のデッキを組もう。
          </p>
        )}
        <div className="deck-edit-list mt-3 grid gap-3">
          {decks.map((deck) => (
            <div
              key={deck.id}
              className="rounded-2xl p-3"
              style={{
                background: "linear-gradient(160deg,#131b3d,#0a0f24)",
                border: "1px solid #26336b",
                boxShadow: "0 8px 22px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.12)",
              }}
            >
              <div className="flex items-baseline justify-between gap-2">
                <p className="min-w-0 truncate font-dot text-[18px] font-bold text-white">{deck.name}</p>
                <span className="shrink-0 font-dot text-[12px] text-[#9fb2d8]">
                  合計HP{deck.cardIds.reduce((a, id) => { const c = byId.get(id); return a + (c ? leveledHp(c) : 0); }, 0)}
                </span>
              </div>
              {/* Deck frames (2026-12-17): always monsters
                  big on the left, items big on the right
                  (stacked on phones), minus at each slot's
                  top-right quick-removes and saves. */}
              <div className="mt-2.5 grid gap-4 lg:grid-cols-2">
                {(
                  [
                    { label: "モンスター", ids: deck.cardIds, isItem: false },
                    { label: "SP", ids: deck.itemIds, isItem: true },
                  ] as const
                ).map((side) => (
                  <section key={side.label} aria-label={side.label} className="min-w-0">
                    <h3 className="font-dot text-[15px] font-bold text-white">{side.label}</h3>
                    <div className="mt-1.5 grid grid-cols-3 gap-2.5">
                      {[0, 1, 2].map((i) => {
                        const member = byId.get(side.ids[i] ?? -1);
                        return (
                          <div key={i} className="relative min-w-0">
                            <button
                              type="button"
                              disabled={!member}
                              data-nda-tut="deck-card"
                              aria-label={member ? `${member.name}の詳細を見る` : `${side.label}枠${i + 1}（空き）`}
                              onClick={() => { if (member) openDeckDetail(member, deck.id); }}
                              className="block w-full transition-transform duration-150 active:scale-95 disabled:active:scale-100"
                            >
                              <DeckThumb card={member} size="full" />
                            </button>
                            {member && (
                              <DeckRemoveButton
                                name={member.name}
                                onRemove={() =>
                                  save.mutate({
                                    id: deck.id,
                                    name: deck.name,
                                    cardIds: side.isItem
                                      ? deck.cardIds
                                      : deck.cardIds.filter((x) => x !== member.id),
                                    itemIds: side.isItem
                                      ? deck.itemIds.filter((x) => x !== member.id)
                                      : deck.itemIds,
                                  })
                                }
                              />
                            )}

                          </div>
                        );
                      })}
                    </div>
                  </section>
                ))}
              </div>
              {confirmDeleteId === deck.id ? (
                <div className="mt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => del.mutate(deck.id)}
                    className="min-h-[42px] flex-1 rounded-xl font-dot text-[13px] font-bold text-white"
                    style={{ background: "#c0272d" }}
                  >
                    本当に削除する
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(null)}
                    className="min-h-[42px] flex-1 rounded-xl font-dot text-[13px] font-bold text-white"
                    style={{ background: "#1d2c5c", border: "1px solid #26336b" }}
                  >
                    やめる
                  </button>
                </div>
              ) : (
                <div className="mt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => onBattleDeck(deck)}
                    disabled={deck.cardIds.length === 0}
                    aria-label={`デッキ「${deck.name}」でバトルへ`}
                    className="min-h-[42px] flex-[2] rounded-xl font-dot text-[14px] font-bold disabled:opacity-40"
                    style={{ background: "linear-gradient(180deg,#ff7a4d,#e84a1f)", color: "#fff", border: "2px solid #ffb08a" }}
                  >
                    このデッキでバトル
                  </button>
                  <button
                    type="button"
                    onClick={() => startEdit(deck)}
                    aria-label={`デッキ「${deck.name}」を編集する`}
                    className="min-h-[42px] flex-1 rounded-xl font-dot text-[13px] font-bold text-white"
                    style={{ background: "#1d2c5c", border: "1px solid #38bdf8" }}
                  >
                    編集
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(deck.id)}
                    aria-label={`デッキ「${deck.name}」を削除する`}
                    className="min-h-[42px] rounded-xl px-3 font-dot text-[13px] font-bold"
                    style={{ background: "#101736", color: "#ff9a8a", border: "1px solid #5c2636" }}
                  >
                    削除
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
        {renderDeckDetail()}
      </div>
    );
  }

  const pool =
    pickTab === "rental" ? rentals
    : cards.filter((c) => (pickTab === "item" ? c.classId === "item" : c.classId !== "item")); // nda-urlr-tab-remove-v1 UR・LRもモンスター
  const shown = applyCardFilter(pool, filter);
  const canSave = editing.name.trim().length > 0 && editing.cardIds.length > 0 && !save.isPending;
  return (
    <div className="deck-editing-screen px-4 pb-6 pt-2" data-nda-polish="deck-edit-parchment-v1">
      {/* nda-polish-deck-edit-parchment-v1: デッキ編集の紺地を羊皮紙＋金へ */}
      <h2 className="font-dot text-[20px] text-[#4a3200]">
        {editing.id != null ? "デッキ編集" : "新規デッキ作成"}
      </h2>
      <label className="mt-3 block">
        <span className="font-dot text-[12px] text-[#7a5c1e]">デッキ名</span>
        <input
          {...FIELDS.saveDeck.name}
          type="text"
          value={editing.name}
          onChange={(e) => setEditing({ ...editing, name: e.target.value })}
          placeholder="デッキ名を入力"
          aria-label="デッキ名"
          autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false} enterKeyHint="done"
          className="mt-1 min-h-[46px] w-full rounded-xl px-3 font-dot text-[16px] text-[#3a2c08] outline-none placeholder:text-[#9a7b3a]"
          style={{ background: "linear-gradient(180deg,#fffdf2,#fff6dd)", border: "2px solid #b98d2f", boxShadow: "inset 0 2px 6px rgba(138,106,36,0.22)", caretColor: "#b96f06" }}
        />
      </label>
      {/* Deck frames (2026-12-17): always monsters big on
          the left, items big on the right; stacked big on
          phones. Minus at each slot's top-right removes. */}
      <div
        className="mt-3 grid gap-4 rounded-2xl p-3 sm:p-4 lg:grid-cols-2"
        style={{ background: "rgba(255,246,221,0.92)", border: "2px solid #b98d2f", boxShadow: "0 6px 18px rgba(138,106,36,0.25)" }}
      >
        {(
          [
            { label: "モンスター", ids: editing.cardIds, remove: toggleMonster },
            { label: "SP", ids: editing.itemIds, remove: toggleItem },
          ] as const
        ).map((side) => (
          <section key={side.label} aria-label={side.label} className="min-w-0">
            <h3 className="font-dot text-[16px] font-bold text-[#4a3200]">{side.label}</h3>
            <div className="mt-2 grid grid-cols-3 gap-2.5">
              {[0, 1, 2].map((i) => {
                const id = side.ids[i];
                const card = id != null ? byId.get(id) : undefined;
                return (
                  <div key={i} className="relative min-w-0">
                    <button
                      type="button"
                      disabled={!card}
                      data-nda-tut="deck-card"
                      aria-label={card ? `${card.name}の詳細を見る` : `${side.label}枠${i + 1}（空き）`}
                      onClick={() => { if (card) openDeckDetail(card, null); }}
                      className="block w-full"
                    >
                      <span
                        key={card && lastSet?.id === card.id ? `set-${lastSet.n}` : "slot"}
                        className={card && lastSet?.id === card.id ? "deck-set-pop block" : "block"}
                      >
                        <DeckThumb card={card} size="full" />
                      </span>
                    </button>
                    {card && (
                      <DeckRemoveButton name={card.name} onRemove={() => side.remove(card.id)} />
                    )}

                  </div>
                );
              })}
            </div>
          </section>
        ))}
        {notice && <p className="text-[13px] font-bold text-[#b96f06] lg:col-span-2">{notice}</p>}
      </div>
      <div className="nda-deck-pick-tabs mt-3 flex gap-1.5" role="tablist" aria-label="カード一覧の切り替え">
        {(
          [
            { id: "monster", label: `モンスター（${editing.cardIds.length}/3）` },
            { id: "item", label: `SP（${editing.itemIds.length}/3）` },
            { id: "rental", label: "レンタル" }, // nda-rental-tab-unify-v1 他タブと同じく常設・枚数はバッジ
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={pickTab === t.id}
            data-nda-tut={t.id === "item" ? "deck-tab-item" : t.id === "rental" ? "deck-tab-rental" : "deck-tab-monster"}
            onClick={() => { setPickTab(t.id); emitTut("deck-tab", { kind: t.id }); }}
            className={`nda-deck-pick-tab min-h-[44px] flex-1 font-dot text-[14px] font-bold${pickTab === t.id ? " nda-deck-pick-tab--on" : ""}`}
            style={{
              background: pickTab === t.id ? "linear-gradient(180deg,#ffd76a,#e8a91c)" : "#fff6dd",
              color: pickTab === t.id ? "#4a3200" : "#7a5c1e",
              border: pickTab === t.id ? "2px solid #b96f06" : "1px solid #d9bd7a",
            }}
          >
            {t.label}
            {t.id === "rental" && (
              <span className="nda-tab-count" aria-label={`レンタル${rentals.length}枚`}>{rentals.length}</span>
            )}
          </button>
        ))}
      </div>
      <div className="mt-2">
        <CardFilterBar cards={pool} value={filter} resultCount={shown.length} onChange={setFilter} />
      </div>
      {shown.length === 0 ? (
        <p className="py-10 text-center text-[13px] text-[#7a5c1e]">
          {pool.length === 0
            ? pickTab === "item"
              ? "SPカードはSPガチャで手に入るよ。3枚まで持ち込めて、バトル中のSPチャンスで使えるよ。"
              : pickTab === "rental"
                ? "レンタルカードはチュートリアル終了後にもらえるよ。"
                : "まだカードがない。ガチャで集めよう。"
            : "条件に合うカードがない"}
        </p>
      ) : (
        <div className="deck-pick-grid grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-5">
          {shown.map((c) => {
            const chosen =
              pickTab === "item" ? editing.itemIds.includes(c.id) : editing.cardIds.includes(c.id);
            const order =
              pickTab === "item" ? editing.itemIds.indexOf(c.id) : editing.cardIds.indexOf(c.id);
            return (
              <div key={c.id} className="relative">
                <button
                  type="button"
                  data-nda-tut="deck-card"
                  aria-label={`${c.name}の詳細を見る`}
                  onClick={() => openDeckDetail(c, null)}
                  className="block w-full transition-transform duration-150 active:scale-95"
                >
                  <CardTile fighter={c} selected={chosen} />
                </button>
                <button
                  type="button"
                  aria-pressed={chosen}
                  data-nda-tut={pickTab === "item" ? "deck-add-item" : "deck-add-monster"}
                  aria-label={`${c.name}を${chosen ? "デッキから外す" : "デッキに入れる"}`}
                  onClick={() => (pickTab === "item" ? toggleItem(c.id) : toggleMonster(c.id))}
                  className="absolute right-1 top-1 z-10 flex h-10 w-10 items-center justify-center rounded-full font-dot text-[17px] font-bold"
                  style={{
                    background: chosen ? "#f4c92f" : "#fffaf0",
                    color: chosen ? "#4a3200" : "#b96f06",
                    border: "1.5px solid #b98d2f",
                    boxShadow: "0 2px 8px rgba(138,106,36,0.35)",
                  }}
                >
                  {chosen ? order + 1 : "＋"}
                </button>
              </div>
            );
          })}
        </div>
      )}
      {saveError && <p className="mt-3 text-[13px] font-bold text-[#b3261e]">{saveError}</p>}
      {editing.cardIds.length === 0 && (
        <p className="mt-3 text-center text-[12px] text-[#7a5c1e]">モンスターを1枚以上選ぶと保存できる</p>
      )}
      <div className="deck-save-bar sticky shell-sticky-bottom mt-4 flex gap-2">
        <button
          type="button"
          data-nda-tut="deck-save"
          disabled={!canSave}
          onClick={() =>
            save.mutate({
              id: editing.id,
              name: editing.name.trim(),
              cardIds: editing.cardIds,
              itemIds: editing.itemIds,
            })
          }
          className="min-h-[52px] flex-[2] rounded-2xl font-dot text-[16px] font-bold disabled:opacity-40"
          style={{
            background: "linear-gradient(180deg,#3ecf8a,#1d9e5f)",
            color: "#06281a",
            border: "2px solid #8affc9",
            boxShadow: "0 10px 24px rgba(0,0,0,0.5)",
          }}
        >
          {save.isPending ? "保存中…" : "デッキを保存"}
        </button>
        <button
          type="button"
          onClick={() => setEditing(null)}
          className="min-h-[52px] flex-1 rounded-2xl font-dot text-[14px] font-bold text-[#6b4d12]"
          style={{ background: "#fff6dd", border: "2px solid #b98d2f", boxShadow: "0 6px 18px rgba(138,106,36,0.3)" }}
        >
          やめる
        </button>
      </div>
      {renderDeckDetail()}
    </div>
  );
}

// The カード hub: the bottom nav's card home, with the two
// doors a player actually comes here for — deck building
// (the battle screen's deployment selection) and the
// collection — plus the read-only internal-data report.
function CardsHubView({
  cards,
  onDeck,
  onCollection,
  onMyColle,
  onPaint,
  onTrade,
  onOpenCard,
}: {
  cards: Card[];
  onDeck: () => void;
  onCollection: () => void;
  // nda-mycolle-entry-topright-v1
  onMyColle: () => void;
  // nda-paint-v1: マイコレの横のペイント入口
  onPaint: () => void;
  // nda-trade-hub-v1: マイコレとペイントの真ん中のトレード入口
  onTrade: () => void;
  onOpenCard: (id: number) => void;
}) {
  const monsters = cards.filter((c) => c.classId !== "item").length;
  const items = cards.length - monsters;
  const lr = cards.filter((c) => c.rarity === "lr").length;
  const sp = cards.filter((c) => c.rarity === "legend").length;
  // The three proudest cards fan out over the hub hero:
  // rarest first, then the biggest HP.
  const rarityRank: Record<string, number> = { lr: 5, legend: 4, ultra: 3, sr: 2, rare: 1, normal: 0 };
  const showcase = [...cards]
    .filter((c) => c.classId !== "item")
    .sort((a, b) => (rarityRank[b.rarity] ?? 0) - (rarityRank[a.rarity] ?? 0) || b.hp - a.hp)
    .slice(0, 3);
  const fanRot = ["-9deg", "0deg", "9deg"];
  // Newest first (listCards order): the freshest haul, one
  // tap from its detail, plus the collection's vital signs.
  const recent = cards.slice(0, 8);
  const favSet = loadFavorites();
  const favCount = cards.filter((c) => favSet.has(c.id)).length;
  return (
    <div className="px-4 pt-3">
      {/* nda-mycolle-entry-topright-v1: カード画面を開いて
          すぐ右上にマイコレ入口。他UIと重ねず1行で置く。 */}
      {/* nda-trade-hub-v1: カード画面にもマイコレ・トレード・
          ペイントの3入口をこの順で置く（トレードは真ん中）。
          スマホでも1行に収め、隣のタップ判定へ食い込まない。 */}
      <div className="nda-album-entry-row mx-auto mb-2.5 flex w-full max-w-sm flex-nowrap justify-end gap-2 lg:max-w-4xl">
        <MyColleEntryButton onClick={onMyColle} />
        <TradeEntryButton onClick={onTrade} />
        <PaintEntryButton onClick={onPaint} />
      </div>
      <div className="mx-auto grid w-full max-w-sm gap-3 [&>*]:min-w-0 lg:max-w-4xl lg:grid-cols-2 lg:gap-4">
        {/* Hero: the collection at a glance — top cards fanned
            over the arena wash, counts as glowing chips. */}
        <section
          aria-label="コレクションのまとめ"
          className="collection-hero-panel relative overflow-hidden rounded-2xl px-4 pb-4 pt-3 lg:col-span-2"
          style={{
            background:
              "radial-gradient(rgba(138,106,36,0.10) 1px, transparent 1.4px) 0 0 / 9px 9px, radial-gradient(120% 90% at 50% -10%, rgba(255,215,106,0.55), transparent 60%), linear-gradient(180deg,#fffaf0,#f7ead0 58%,#ecd9a8)",
            border: "2.5px solid #a87b14",
            boxShadow: "0 4px 0 #6e4f08, 0 16px 32px rgba(74,48,8,0.42), inset 0 2px 0 #fff",
          }}
        >
          <p className="font-dot text-center text-[15px] text-[#5a3d05]" style={{ textShadow: "0 1.5px 0 #fff" }}>
            集めたカード {cards.length}枚
          </p>
          {showcase.length > 0 ? (
            <div className="mt-2 flex items-end justify-center" aria-hidden="true">
              {showcase.map((c, i) => {
                return (
                  <div
                    className="hub-fan-card relative"
                    style={{
                      width: i === 1 ? 104 : 88,
                      marginLeft: i === 0 ? 0 : -18,
                      zIndex: i === 1 ? 2 : 1,
                      ["--hub-rot" as string]: fanRot[i] ?? "0deg",
                      animationDelay: `${i * 0.35}s`,
                    }}
                  >
                    <CardTile fighter={c} />
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="mt-3 text-center text-[13px] font-bold text-[#7a5a1e]">ガチャで名前を呼ぶと、カードが集まっていく</p>
          )}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5" aria-label="レアリティ別の枚数">
            {[
              { label: `モンスター ${monsters}`, kind: "monster", bg: "linear-gradient(180deg,#7dd3fc,#2a7ab0)", fg: "#06283f" },
              ...(lr > 0 ? [{ label: `LR ${lr}`, bg: RARITY_COLOR.lr ?? "#c9a6ff", fg: "#0a0f24" }] : []),
              ...(sp > 0 ? [{ label: `UR ${sp}`, bg: RARITY_COLOR.legend ?? "#e60033", fg: "#ffffff" }] : []),
              { label: `SP ${items}`, kind: "item", bg: "linear-gradient(180deg,#ffe98a,#d9a91f)", fg: "#2a1c00" },
            ].map((chip) => (
              <span
                key={chip.label}
                className={`collection-chip ${"kind" in chip ? `collection-chip--${chip.kind}` : ""} font-dot rounded-full px-2.5 py-1 text-[12px]`}
                style={{ background: chip.bg, color: chip.fg, boxShadow: "inset 0 1px 0 rgba(255,255,255,0.6), 0 2px 6px rgba(0,0,0,0.4)" }}
              >
                {chip.label}
              </span>
            ))}
          </div>
          {cards.length > 0 && (
            <div className="mt-3.5 text-left">
              <MilestoneBar count={cards.length} />
              {favCount > 0 && (
                <p className="font-dot mt-2 text-center text-[12px] text-[#7a5a1e]">★お気に入り {favCount}枚</p>
              )}
            </div>
          )}
        </section>
        {recent.length > 0 && (
          <section aria-label="最近手に入れたカード" className="nda-recent-cards rounded-2xl p-2.5 lg:col-span-2" style={{ background: "linear-gradient(180deg,#fffaf0,#f7ead0 60%,#ecd9a8)", border: "2px solid #a87b14", boxShadow: "0 3px 0 #6e4f08, 0 10px 24px rgba(74,48,8,0.30), inset 0 1.5px 0 #fff" }}>
            <div className="flex items-center justify-between px-0.5">
              <p className="font-dot text-[15px] font-black text-[#4a3200]">最近手に入れたカード</p>
              <button
                type="button"
                onClick={onCollection}
                className="nda-recent-all font-dot min-h-[36px] rounded-full px-3 text-[12.5px] font-black text-[#4a3200]"
                style={{ background: "linear-gradient(180deg,#ffe98a,#f4b92f)", border: "2px solid #a87b14", boxShadow: "0 2.5px 0 #6e4f08, inset 0 1px 0 #fff" }}
                aria-label="コレクションを全部見る"
              >
                全部見る ▶
              </button>
            </div>
            <div
              className="flex gap-2 overflow-x-auto pb-1 pt-1"
              style={{ scrollSnapType: "x proximity", scrollbarWidth: "none" }}
            >
              {recent.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onOpenCard(c.id)}
                  aria-label={`${c.name}の詳細を見る`}
                  className="relative block shrink-0 transition-transform duration-150 active:scale-95"
                  style={{ width: 86, scrollSnapAlign: "start" }}
                >
                  <CardTile fighter={c} />
                  {i < 3 && (
                    <span
                      aria-hidden="true"
                      className="font-dot absolute left-1 top-7 z-20 -rotate-6 rounded-md px-1 py-px text-[9px] font-bold"
                      style={{
                        background: "linear-gradient(100deg,#f4532a,#f4c92f)",
                        color: "#1a0f2e",
                        border: "1.5px solid #0b0f22",
                        boxShadow: "2px 2px 0 rgba(0,0,0,0.45)",
                      }}
                    >
                      新着
                    </span>
                  )}
                </button>
              ))}
            </div>
          </section>
        )}
        <button
          type="button"
          onClick={onCollection}
          className="hub-entry hub-entry--collection w-full px-4 py-4 text-left"
          style={{
            minHeight: 76,
            borderRadius: 14,
            border: "2px solid #b06af0",
            background:
              "radial-gradient(rgba(255,255,255,0.14) 1.2px, transparent 1.5px) 0 0 / 12px 12px, linear-gradient(120deg, rgba(124,58,237,0.55), rgba(176,106,240,0.22) 60%, rgba(16,23,54,0.9))",
            boxShadow: "0 5px 0 rgba(46,16,101,0.8), 0 12px 24px rgba(124,58,237,0.35), inset 0 1px 0 rgba(255,255,255,0.35)",
          }}
        >
          <span className="flex items-center justify-between">
            <span className="font-dot text-[21px] text-white" style={{ textShadow: "0 2px 0 rgba(0,0,0,0.5)" }}>コレクション</span>
            <span aria-hidden="true" className="font-dot text-[18px] text-[#e6d5ff]">▶</span>
          </span>
          <span className="mt-1 block text-[12px] leading-relaxed text-[#d9ccff]">
            集めたカード {cards.length}枚（カード {monsters}枚 / SP {items}枚）を見る
          </span>
        </button>
        <button
          type="button"
          onClick={onDeck}
          className="hub-entry hub-entry--deck w-full px-4 py-4 text-left"
          style={{
            minHeight: 76,
            borderRadius: 14,
            border: "2px solid #38bdf8",
            background:
              "radial-gradient(rgba(255,255,255,0.14) 1.2px, transparent 1.5px) 0 0 / 12px 12px, linear-gradient(120deg, rgba(14,116,233,0.5), rgba(56,189,248,0.20) 60%, rgba(16,23,54,0.9))",
            boxShadow: "0 5px 0 rgba(6,40,63,0.8), 0 12px 24px rgba(56,189,248,0.30), inset 0 1px 0 rgba(255,255,255,0.35)",
          }}
        >
          <span className="flex items-center justify-between">
            <span className="font-dot text-[21px] text-white" style={{ textShadow: "0 2px 0 rgba(0,0,0,0.5)" }}>デッキ編成</span>
            <span aria-hidden="true" className="font-dot text-[18px] text-[#bfe9ff]">▶</span>
          </span>
          <span className="mt-1 block text-[12px] leading-relaxed text-[#c9e9ff]">
            バトルに出すカードとSPカードを選んで、デッキを組む
          </span>
        </button>
      </div>
      <DataStatsPanel />
    </div>
  );
}

// Read-only report of the game's internal definition data,
// aggregated programmatically from the source definition
// tables by scripts/count-data.mjs and served by the
// dataStats action. The player's collection is not counted
// here, and opening this panel changes nothing.
// nda-polish-datapanel-parchment-v1: 内部データ集計も明るい羊皮紙＋金に統一（紺の暗さ禁止）
function DataStatsPanel() {
  // nda-admin-password-v1: owner-only. The aggregation is
  // not even requested until the password is entered; the
  // server (and local backend) verify it by hash as well.
  const [adminPassword, setAdminPassword] = useState("");
  const [unlockedPassword, setUnlockedPassword] = useState<string | null>(null);
  const statsQuery = useQuery({
    queryKey: ["dataStats", unlockedPassword],
    queryFn: () => api.dataStats({ adminPassword: unlockedPassword ?? undefined }),
    enabled: unlockedPassword != null,
    retry: false,
  });
  const s = statsQuery.data;
  const num = (n: number) => n.toLocaleString("ja-JP");
  const row = (label: string, value: string) => (
    <div className="flex items-baseline justify-between gap-3 py-0.5">
      <span className="text-[12px] text-[#6b4e12]">{label}</span>
      <span className="font-dot text-[14px] text-[#3a2a10]">{value}</span>
    </div>
  );
  return (
    <details
      aria-label="内部データ集計"
      className="mx-auto mt-6 max-w-sm border px-4 py-3 lg:max-w-4xl"
      style={{ borderColor: "#b98d2f", background: "linear-gradient(180deg,rgba(255,248,220,0.92),rgba(243,226,179,0.92))", borderRadius: 12 }}
    >
      <summary className="font-dot cursor-pointer text-[14px] text-[#7a5c1e]">内部データ集計（タップで開く）</summary>
      <p className="mt-1 text-[11px] leading-relaxed text-[#7a5c1e]">
        ゲーム内部の定義データを集計した読み取り専用のレポートです。所持カード（コレクション）は含みません。
      </p>
      {unlockedPassword == null && (
        <div className="mt-2 flex items-center gap-2">
          <input
            type="password"
            value={adminPassword}
            onChange={(e) => setAdminPassword(e.target.value)}
            placeholder="パスワード"
            aria-label="内部データ集計のパスワード"
            autoComplete="current-password"
            className="min-w-0 flex-1 rounded-lg border px-3 py-2 text-[14px]"
            style={{ borderColor: "#b98d2f", background: "#fffaf0", color: "#3a2a10" }}
          />
          <button
            type="button"
            disabled={!adminPassword}
            onClick={() => setUnlockedPassword(adminPassword)}
            className="font-dot shrink-0 rounded-lg px-4 py-2 text-[14px]"
            style={{ background: "linear-gradient(180deg,#fffaf0,#f3e5bd)", color: "#5a3d05", border: "2px solid #b98d2f" }}
          >
            開く
          </button>
        </div>
      )}
      {unlockedPassword != null && statsQuery.isError && (
        <div className="mt-2">
          <p className="text-[13px] text-[#a31621]" role="alert">パスワードが違います</p>
          <button
            type="button"
            onClick={() => { setUnlockedPassword(null); setAdminPassword(""); }}
            className="mt-1 text-[13px] text-[#7a5c1e] underline"
          >
            パスワードを入れ直す
          </button>
        </div>
      )}
      {unlockedPassword != null && !s && !statsQuery.isError && (
        <p className="mt-2 text-[12px] text-[#6b4e12]">
          読み込み中…
        </p>
      )}
      {s && (
        <div className="mt-2">
          {row("固定カード定義（本体）", `${num(s.fixedCards.total)}件`)}
          {row("　名前配列方式の登録", `${num(s.fixedCards.namesArrays)}件`)}
          {row("　定義表（DEFS）の表 / カード", `${num(s.fixedCards.defsTables)}表 / ${num(s.fixedCards.defsCards)}件`)}
          {row("　直接指定の名前", `${num(s.fixedCards.directNames)}件`)}
          {row("　勇者の番号違い", `${num(s.fixedCards.yushaVariants)}種`)}
          {row("別名の総数", `${num(s.aliases.total)}件`)}
          {row("　名前配列から", `${num(s.aliases.fromNamesArrays)}件`)}
          {row("　定義表から", `${num(s.aliases.fromDefsTables)}件`)}
          {row("　登録名の総数（本体＋別名）", `${num(s.aliases.totalRegisteredNames)}件`)}
          {row("SPカード定義", `${num(s.items.total)}件`)}
          {row("　効果カタログ / メガストーン / 固定SPカード", `${num(s.items.catalog)} / ${num(s.items.megaStones)} / ${num(s.items.otherFixed)}`)}
          {row("形態定義（メガシンカ・合体など）", `${num(s.forms.total)}件`)}
          {row("　メガシンカ / 合体 / オルゴデミーラ形態", `${num(s.forms.mega)} / ${num(s.forms.fusion)} / ${num(s.forms.orgo)}`)}
          {row("　ゴンさん / スーパーサイヤ人 / メガジガルデ / パーフェクト", `${num(s.forms.gonSan)} / ${num(s.forms.superSaiyan)} / ${num(s.forms.megaZygarde)} / ${num(s.forms.zygardePerfect)}`)}
          {row("ランダム生成パターンテーブル", `${num(s.patterns.total)}件`)}
          {s.patterns.tables.map((t) => (
            <div key={t.name}>
              {row(`　${t.name}${t.subset ? "（内訳）" : ""}`, `${num(t.count)}件`)}
            </div>
          ))}
          {row("　組合せ：敵の名前", `${num(s.patterns.combinations.enemyNames)}通り`)}
          {row("　組合せ：ランダム生成の外見", `${num(s.patterns.combinations.appearance)}通り`)}
          {row("　組合せ：アートシーン", `${num(s.patterns.combinations.artScenes)}通り`)}
          <div className="mt-2 border-t pt-2" style={{ borderColor: "#b98d2f" }}>
            {row("総合計", `${num(s.grandTotal)}件`)}
          </div>
          <DataCheckSection check={s.check} num={num} />
        </div>
      )}
    </details>
  );
}

// Automatic data check results (scripts/check-data.mjs, served
// inside dataStats): duplicates, missing art (pending),
// registration gaps, description gaps and rule violations over
// the whole fixed-card catalog. Read-only; examples are capped
// in the summary, the full lists live in scripts/check-report.md.
function DataCheckSection({
  check,
  num,
}: {
  check: {
    generatedAt: string;
    totals: {
      canonicalCards: number;
      aliasClaims: number;
      species: number;
      artKeys: number;
      pendingArtCards: number;
    };
    severityTotals: { error: number; warn: number; info: number };
    categories: {
      id: string;
      severity: string;
      label: string;
      count: number;
      examples: string[];
    }[];
    pendingArtNames: string[];
  };
  num: (n: number) => string;
}) {
  const sevLabel: Record<string, string> = {
    error: "エラー",
    warn: "注意",
    info: "情報",
  };
  const sevColor: Record<string, string> = {
    error: "#c0392b",
    warn: "#9a6a00",
    info: "#1d6fb8",
  };
  const date = new Date(check.generatedAt).toLocaleString("ja-JP", {
    timeZone: "Asia/Tokyo",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
  const [copied, setCopied] = useState(false);
  // nda-internal-copy-v1: 内部データ下のコピーボタン。
  // エラー/注意/情報の全カテゴリ詳細（表示分）と絵未生成一覧、
  // わざ・アビリティ説明欠落を含む欠落関連をまとめて文字コピー。
  const copyAll = async () => {
    const lines: string[] = [
      `ネームドットアリーナ 内部データ 自動チェック結果（${date}時点）`,
      `固定カード${num(check.totals.canonicalCards)}件・別名${num(check.totals.aliasClaims)}件・絵キー${num(check.totals.artKeys)}件`,
      `エラー ${num(check.severityTotals.error)}件 / 注意 ${num(check.severityTotals.warn)}件 / 情報 ${num(check.severityTotals.info)}件`,
      "",
    ];
    for (const c of check.categories) {
      lines.push(`[${sevLabel[c.severity] ?? c.severity}] ${c.label}: ${num(c.count)}件`);
      if (c.count === 0) lines.push("  問題なし");
      for (const ex of c.examples) lines.push(`  ${ex}`);
      if (c.count > c.examples.length)
        lines.push(`  …ほか${num(c.count - c.examples.length)}件`);
      lines.push("");
    }
    if (check.pendingArtNames.length > 0) {
      lines.push(`絵未生成カード一覧（${num(check.totals.pendingArtCards)}枚）`);
      lines.push(check.pendingArtNames.join("、"));
      if (check.totals.pendingArtCards > check.pendingArtNames.length)
        lines.push(`…ほか${num(check.totals.pendingArtCards - check.pendingArtNames.length)}枚`);
    }
    const text = lines.join("\n");
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="mt-3 border-t pt-2" style={{ borderColor: "#b98d2f" }}>
      <p className="font-dot text-[14px] text-[#3a2a10]">
        自動チェック結果（{date}時点）
      </p>
      <p className="mt-1 text-[11px] leading-relaxed text-[#7a5c1e]">
        固定カード{num(check.totals.canonicalCards)}件・別名
        {num(check.totals.aliasClaims)}件・絵キー{num(check.totals.artKeys)}
        件を対象に、重複・絵未生成・登録漏れ・説明欠落・ルール違反を検出します。
      </p>
      <p className="font-dot mt-2 text-[14px]">
        <span style={{ color: sevColor.error }}>
          エラー {num(check.severityTotals.error)}件
        </span>
        <span className="text-[#7a5c1e]"> / </span>
        <span style={{ color: sevColor.warn }}>
          注意 {num(check.severityTotals.warn)}件
        </span>
        <span className="text-[#7a5c1e]"> / </span>
        <span style={{ color: sevColor.info }}>
          情報 {num(check.severityTotals.info)}件
        </span>
      </p>
      <div className="mt-2">
        {check.categories.map((c) => (
          <details key={c.id} className="py-0.5">
            <summary
              className="flex cursor-pointer items-baseline justify-between gap-3"
              aria-label={`${c.label} ${num(c.count)}件`}
            >
              <span className="text-[12px] text-[#6b4e12]">
                <span style={{ color: sevColor[c.severity] }}>
                  [{sevLabel[c.severity] ?? c.severity}]
                </span>{" "}
                {c.label}
              </span>
              <span
                className="font-dot text-[14px]"
                style={{
                  color: c.count > 0 ? sevColor[c.severity] : "#a08a5a",
                }}
              >
                {num(c.count)}件
              </span>
            </summary>
            {c.count === 0 ? (
              <p className="py-1 pl-3 text-[11px] text-[#1e7a3c]">問題なし</p>
            ) : (
              <ul className="py-1 pl-3">
                {c.examples.map((ex, i) => (
                  <li
                    key={i}
                    className="text-[11px] leading-relaxed text-[#4a3508]"
                  >
                    {ex}
                  </li>
                ))}
                {c.count > c.examples.length && (
                  <li className="text-[11px] text-[#7a5c1e]">
                    …ほか{num(c.count - c.examples.length)}件
                  </li>
                )}
              </ul>
            )}
          </details>
        ))}
      </div>
      {check.pendingArtNames.length > 0 && (
        <details className="mt-2">
          <summary
            className="font-dot cursor-pointer text-[13px]"
            style={{ color: sevColor.error }}
            aria-label={`絵未生成カード一覧 ${num(check.totals.pendingArtCards)}枚`}
          >
            絵未生成カード一覧（{num(check.totals.pendingArtCards)}枚）
          </summary>
          <p className="py-1 text-[11px] leading-relaxed text-[#4a3508]">
            {check.pendingArtNames.join("、")}
            {check.totals.pendingArtCards > check.pendingArtNames.length &&
              `、…ほか${num(check.totals.pendingArtCards - check.pendingArtNames.length)}枚`}
          </p>
        </details>
      )}
      <button
        type="button"
        onClick={() => void copyAll()}
        aria-label="エラー・絵未生成・説明欠落など内部データの詳細をすべてコピー"
        className="font-dot mt-3 w-full cursor-pointer px-3 py-2 text-[13px]"
        style={{
          borderRadius: 10,
          border: "2px solid #b98d2f",
          background: "linear-gradient(180deg,#fff8dc,#f3e2b3)",
          color: "#5a3d05",
          boxShadow: "0 3px 0 rgba(110,79,8,0.55)",
        }}
      >
        {copied ? "コピーした！" : "詳細をすべてコピー"}
      </button>
    </div>
  );
}

// Debug-only full reset (nda-debug-full-reset-v1): erases
// everything except score-attack ranking scores and restarts
// from title / name entry / tutorial / install guide.

// ショップ (player request 2026-12-16): ジュエル is spent here.
// The プレミアムスリーブ (5000ジュエル) premium-izes one card —
// generated hologram-dot sleeve over the whole card.
function ShopView({ cards, mode = "shop" }: { cards: Card[]; mode?: "shop" | "bag" }) { // nda-bag-v1 shop=購入のみ bag=使用のみ
  const queryClient = useQueryClient();
  const profile = useQuery({ queryKey: ["profile"], queryFn: () => api.getProfile({}) });
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [confirmCard, setConfirmCard] = useState<Card | null>(null);
  const [celebrateCard, setCelebrateCard] = useState<Card | null>(null);
  const coins = profile.data?.coins ?? 0;
  const seals = profile.data?.premiumSeals ?? 0;
  const fruits = profile.data?.powerFruits ?? 0;
  const fruitPrice = profile.data?.powerFruitPrice ?? 1500;
  const [confirmFruitCard, setConfirmFruitCard] = useState<Card | null>(null);
  const resetFruits = profile.data?.resetFruits ?? 0;
  const resetFruitPrice = profile.data?.resetFruitPrice ?? 100;
  const [confirmResetCard, setConfirmResetCard] = useState<Card | null>(null);
  const defFruits = profile.data?.defFruits ?? 0;
  const defFruitPrice = profile.data?.defFruitPrice ?? 1500;
  const [confirmDefCard, setConfirmDefCard] = useState<Card | null>(null);
  const spdFruits = profile.data?.spdFruits ?? 0;
  const spdFruitPrice = profile.data?.spdFruitPrice ?? 1500;
  const [confirmSpdCard, setConfirmSpdCard] = useState<Card | null>(null);
  const eireiDrops = profile.data?.eireiDrops ?? 0; // nda-eirei-shizuku-v1
  const eireiDropPrice = profile.data?.eireiDropPrice ?? 10000;
  const [confirmEireiCard, setConfirmEireiCard] = useState<Card | null>(null);
  const rainbowCrystals = profile.data?.rainbowCrystals ?? 0; // nda-rainbow-crystal-v1 あいことば専用・ショップ販売なし
  const [confirmCrystalCard, setConfirmCrystalCard] = useState<Card | null>(null);
  const [useKind, setUseKind] = useState<"sleeve" | "atk" | "reset" | "def" | "spd" | "eirei" | "crystal" | EffectSleeveKind | null>(null);
  // nda-effect-sleeve-v1 / nda-sound-sleeve-v1: ハート/スター/サウンド各3000ジュエル
  const heartSleeves = profile.data?.heartSleeves ?? 0;
  const starSleeves = profile.data?.starSleeves ?? 0;
  const soundSleeves = profile.data?.soundSleeves ?? 0;
  const effectSleevePrice = profile.data?.effectSleevePrice ?? 3000;
  const [confirmEffect, setConfirmEffect] = useState<{ card: Card; kind: EffectSleeveKind } | null>(null);
  const buyEffectSleeve = useMutation({
    mutationFn: async ({ kind, count }: { kind: EffectSleeveKind; count: number }) => { let last = await api.buyEffectSleeve({ kind }); for (let i = 1; i < count; i++) last = await api.buyEffectSleeve({ kind }); return last; },
    onSuccess: (data, { kind, count }) => {
      setError(null);
      const label = kind === "heart" ? "ハートエフェクトスリーブ" : kind === "star" ? "スターエフェクトスリーブ" : "サウンドエフェクトスリーブ";
      const owned = kind === "heart" ? data.heartSleeves : kind === "star" ? data.starSleeves : data.soundSleeves;
      setMsg(`${label}を${count}枚買った！（所持 ${owned}枚）カバンの「装着」からカードを選んでね`); celebrateBuy(label, count, "枚", null);
      void queryClient.invalidateQueries();
    },
    onError: (e) => { setMsg(null); setError(e instanceof Error ? e.message : "購入に失敗しました"); },
  });
  const applyEffectSleeve = useMutation({
    mutationFn: async ({ cardId, kind }: { cardId: number; kind: EffectSleeveKind }) => await api.applyEffectSleeve({ cardId, kind }),
    onSuccess: (data, { cardId, kind }) => {
      setError(null);
      const base = cards.find((c) => c.id === cardId) ?? confirmEffect?.card;
      setConfirmEffect(null);
      const label = kind === "heart" ? "ハートエフェクトスリーブ" : kind === "star" ? "スターエフェクトスリーブ" : "サウンドエフェクトスリーブ";
      if (base) setFruitCelebrate({ card: { ...base, effectSleeve: kind }, title: "装着！", line: `「${data.cardName}」に${label}`, color: kind === "heart" ? "#ff4d7e" : kind === "star" ? "#d99a00" : "#9333ea" });
      playAcquisitionSe("lr");
      try { navigator.vibrate?.([60, 40, 120]); } catch { /* ignore */ }
      setMsg(`「${data.cardName}」に${label}を装着した！カード表示とバトルで演出が出るよ`);
      void queryClient.invalidateQueries();
    },
    onError: (e) => { setMsg(null); setError(e instanceof Error ? e.message : "装着に失敗しました"); },
  });
  const [fruitCount, setFruitCount] = useState(1); // nda-fruit-count-v1 何個使うか選択
  const [selectedShop, setSelectedShop] = useState<string | null>(null); // nda-shop-shelf-v1 棚で選んだ商品
  const [buyCelebrate, setBuyCelebrate] = useState<{ name: string; count: number; unit: string; icon: string | null } | null>(null); // nda-shop-buy-dopa-v1 購入演出
  const celebrateBuy = (name: string, count: number, unit: string, icon: string | null) => { setBuyCelebrate({ name, count, unit, icon }); playAcquisitionSe("lr"); try { navigator.vibrate?.([50, 30, 90, 30, 140]); } catch { /* ignore */ } };
  const [buyQty, setBuyQty] = useState(1); // nda-shop-buy-qty-v1 購入個数選択
  const [fruitCelebrate, setFruitCelebrate] = useState<{ card: Card | null; title: string; line: string; color: string; icon?: string; mogumogu?: boolean } | null>(null); // nda-fruit-mogumogu-v1
  const price = profile.data?.premiumSealPrice ?? 5000;
  const buy = useMutation({
    mutationFn: async (count: number) => { let last = await api.buyPremiumSeal({}); for (let i = 1; i < count; i++) last = await api.buyPremiumSeal({}); return last; },
    onSuccess: (data, count) => {
      setError(null);
      setMsg(`プレミアムスリーブを${count}枚買った！（所持 ${data.premiumSeals}枚）カバンからカードを選んで入れてね`); celebrateBuy("プレミアムスリーブ", count, "枚", premiumSleeveArt);
      void queryClient.invalidateQueries();
    },
    onError: (e) => {
      setMsg(null);
      setError(e instanceof Error ? e.message : "購入に失敗しました");
    },
  });
  const apply = useMutation({
    mutationFn: async (cardId: number) => await api.applyPremiumSeal({ cardId }),
    onSuccess: (data, cardId) => {
      setError(null);
      const done = cards.find((c) => c.id === cardId) ?? confirmCard;
      setConfirmCard(null);
      if (done) setCelebrateCard({ ...done, premium: true });
      playAcquisitionSe("lr");
      try { navigator.vibrate?.([60, 40, 120]); } catch { /* ignore */ }
      setMsg(`「${data.cardName}」がプレミアム化した！（スリーブ残り ${data.premiumSeals}枚）`);
      void queryClient.invalidateQueries();
    },
    onError: (e) => {
      setMsg(null);
      setError(e instanceof Error ? e.message : "プレミアム化に失敗しました");
    },
  });
  const buyFruit = useMutation({
    mutationFn: async (count: number) => { let last = await api.buyPowerFruit({}); for (let i = 1; i < count; i++) last = await api.buyPowerFruit({}); return last; },
    onSuccess: (data, count) => {
      setError(null);
      setMsg(`パワーベリーを${count}個買った！（所持 ${data.powerFruits}個）カバンから使ってね`); celebrateBuy("パワーベリー", count, "個", chikaraNoMiArt);
      void queryClient.invalidateQueries();
    },
    onError: (e) => { setMsg(null); setError(e instanceof Error ? e.message : "購入に失敗しました"); },
  });
  const applyFruit = useMutation({
    mutationFn: async ({ cardId, count }: { cardId: number; count: number }) => {
      let last = await api.applyPowerFruit({ cardId });
      for (let i = 1; i < count; i++) last = await api.applyPowerFruit({ cardId });
      return last;
    },
    onSuccess: (data, { cardId, count }) => {
      const base = cards.find((c) => c.id === cardId) ?? confirmFruitCard;
      const targetCard = base ? { ...base, atk: base.atk + count, atkBoost: data.atkBoost } : base;
      setError(null); setConfirmFruitCard(null);
      playAcquisitionSe("sr");
      setMsg(`「${data.cardName}」のこうげき+${count}！（パワーベリー×${data.atkBoost}・強化合計+${data.totalBoost}/10・残り${data.powerFruits}個）`); setFruitCelebrate({ card: targetCard, title: `こうげき+${count}！`, line: base ? `「${data.cardName}」 こうげき ${base.atk} → ${base.atk + count}（+${count}）・強化 ${data.totalBoost}/10` : `「${data.cardName}」 パワーベリー×${data.atkBoost}・${data.totalBoost}/10`, color: "#f4532a", icon: chikaraNoMiArt, mogumogu: true });
      void queryClient.invalidateQueries();
    },
    onError: (e) => { setMsg(null); setError(e instanceof Error ? e.message : "パワーベリーの使用に失敗しました"); },
  });
  const buyResetFruit = useMutation({
    mutationFn: async (count: number) => { let last = await api.buyResetFruit({}); for (let i = 1; i < count; i++) last = await api.buyResetFruit({}); return last; },
    onSuccess: (data, count) => { setError(null); setMsg(`マッサラサラダを${count}個買った！（所持 ${data.resetFruits}個）カバンから強化したカードを選んで使ってね`); celebrateBuy("マッサラサラダ", count, "個", resetNoMiArt); void queryClient.invalidateQueries(); },
    onError: (e) => { setMsg(null); setError(e instanceof Error ? e.message : "購入に失敗しました"); },
  });
  const applyResetFruit = useMutation({
    mutationFn: async (cardId: number) => await api.applyResetFruit({ cardId }),
    onSuccess: (data, cardId) => { const base = cards.find((c) => c.id === cardId) ?? confirmResetCard; const targetCard = base ? { ...base, atk: base.atk - (base.atkBoost ?? 0), spd: base.spd - (base.spdBoost ?? 0), atkBoost: 0, defBoost: 0, spdBoost: 0 } : base; setError(null); setConfirmResetCard(null); setMsg(`「${data.cardName}」の強化が元に戻った！（マッサラサラダ残り${data.resetFruits}個）`); playAcquisitionSe("sr"); setFruitCelebrate({ card: targetCard, title: "リセット！", line: `「${data.cardName}」 強化 0/10`, color: "#0284c7", icon: resetNoMiArt, mogumogu: true }); void queryClient.invalidateQueries(); },
    onError: (e) => { setMsg(null); setError(e instanceof Error ? e.message : "マッサラサラダの使用に失敗しました"); },
  });
  const buyDefFruit = useMutation({
    mutationFn: async (count: number) => { let last = await api.buyDefFruit({}); for (let i = 1; i < count; i++) last = await api.buyDefFruit({}); return last; },
    onSuccess: (data, count) => { setError(null); setMsg(`カチコチメロンを${count}個買った！（所持 ${data.defFruits}個）カバンから使ってね`); celebrateBuy("カチコチメロン", count, "個", kachikochiMelonArt); void queryClient.invalidateQueries(); },
    onError: (e) => { setMsg(null); setError(e instanceof Error ? e.message : "購入に失敗しました"); },
  });
  const applyDefFruit = useMutation({
    mutationFn: async ({ cardId, count }: { cardId: number; count: number }) => {
      let last = await api.applyDefFruit({ cardId });
      for (let i = 1; i < count; i++) last = await api.applyDefFruit({ cardId });
      return last;
    },
    onSuccess: (data, { cardId, count }) => { const base = cards.find((c) => c.id === cardId) ?? confirmDefCard; const targetCard = base ? { ...base, defBoost: data.defBoost } : base; setError(null); setConfirmDefCard(null); playAcquisitionSe("sr"); setMsg(`「${data.cardName}」のぼうぎょ+${count}！（カチコチメロン×${data.defBoost}・強化合計+${data.totalBoost}/10・残り${data.defFruits}個）`); setFruitCelebrate({ card: targetCard, title: `ぼうぎょ+${count}！`, line: base ? `「${data.cardName}」 ぼうぎょ ${defenseOf(base)} → ${defenseOf({ ...base, defBoost: data.defBoost })}（+${count}）・強化 ${data.totalBoost}/10` : `「${data.cardName}」 カチコチメロン×${data.defBoost}・${data.totalBoost}/10`, color: "#16a34a", icon: kachikochiMelonArt, mogumogu: true }); void queryClient.invalidateQueries(); },
    onError: (e) => { setMsg(null); setError(e instanceof Error ? e.message : "カチコチメロンの使用に失敗しました"); },
  });
  // nda-eirei-shizuku-v1: 英霊のしずく 10000ジュエル、EXP4500（Lv1→約25）
  const buyEireiDrop = useMutation({
    mutationFn: async (count: number) => { let last = await api.buyEireiDrop({}); for (let i = 1; i < count; i++) last = await api.buyEireiDrop({}); return last; },
    onSuccess: (data, count) => { setError(null); setMsg(`英霊のしずくを${count}個買った！（所持 ${data.eireiDrops}個）カバンから使ってね`); celebrateBuy("英霊のしずく", count, "個", eireiShizukuArt); void queryClient.invalidateQueries(); },
    onError: (e) => { setMsg(null); setError(e instanceof Error ? e.message : "購入に失敗しました"); },
  });
  const applyEireiDrop = useMutation({
    mutationFn: async (cardId: number) => await api.applyEireiDrop({ cardId }),
    onSuccess: (data, cardId) => {
      const base = cards.find((c) => c.id === cardId) ?? confirmEireiCard;
      const res = base ? awardCardExp([{ id: base.id, name: base.name }], 4500)[0] : null;
      setError(null); setConfirmEireiCard(null); playAcquisitionSe("lr");
      try { navigator.vibrate?.([60, 40, 120]); } catch { /* ignore */ }
      setMsg(res ? `「${data.cardName}」にEXP+4,500！ Lv${res.lvBefore} → Lv${res.lvAfter}（英霊のしずく残り${data.eireiDrops}個）` : `「${data.cardName}」に英霊のしずくを使った！`);
      setFruitCelebrate({ card: base ?? null, title: res ? `Lv${res.lvAfter}！` : "レベルアップ！", line: res ? `「${data.cardName}」 EXP+4,500・Lv${res.lvBefore} → Lv${res.lvAfter}` : `「${data.cardName}」`, color: "#d99a00", icon: eireiShizukuArt, mogumogu: true });
      void queryClient.invalidateQueries();
    },
    onError: (e) => { setMsg(null); setError(e instanceof Error ? e.message : "英霊のしずくの使用に失敗しました"); },
  });
  // nda-rainbow-crystal-v1: 虹色の大結晶。使うとモンスターがLv100。
  // Lv100のカードはピッカーに出ないので消費されない。
  const applyRainbowCrystal = useMutation({
    mutationFn: async (cardId: number) => await api.applyRainbowCrystal({ cardId }),
    onSuccess: (data, cardId) => {
      const base = cards.find((c) => c.id === cardId) ?? confirmCrystalCard;
      const res = base ? setCardLevelMax({ id: base.id, name: base.name }) : null;
      setError(null); setConfirmCrystalCard(null); playAcquisitionSe("lr");
      try { navigator.vibrate?.([60, 40, 120]); } catch { /* ignore */ }
      setMsg(res ? `「${data.cardName}」がLv${res.lvBefore} → Lv100になった！（虹色の大結晶残り${data.rainbowCrystals}個）` : `「${data.cardName}」に虹色の大結晶を使った！`);
      setFruitCelebrate({ card: base ?? null, title: "Lv100！", line: res ? `「${data.cardName}」 Lv${res.lvBefore} → Lv100` : `「${data.cardName}」`, color: "#9333ea", icon: rainbowCrystalArt, mogumogu: false });
      void queryClient.invalidateQueries();
    },
    onError: (e) => { setMsg(null); setError(e instanceof Error ? e.message : "虹色の大結晶の使用に失敗しました"); },
  });
  const buySpdFruit = useMutation({
    mutationFn: async (count: number) => { let last = await api.buySpdFruit({}); for (let i = 1; i < count; i++) last = await api.buySpdFruit({}); return last; },
    onSuccess: (data, count) => { setError(null); setMsg(`スピードグレープを${count}個買った！（所持 ${data.spdFruits}個）カバンから使ってね`); celebrateBuy("スピードグレープ", count, "個", speedGrapeArt); void queryClient.invalidateQueries(); },
    onError: (e) => { setMsg(null); setError(e instanceof Error ? e.message : "購入に失敗しました"); },
  });
  const applySpdFruit = useMutation({
    mutationFn: async ({ cardId, count }: { cardId: number; count: number }) => {
      let last = await api.applySpdFruit({ cardId });
      for (let i = 1; i < count; i++) last = await api.applySpdFruit({ cardId });
      return last;
    },
    onSuccess: (data, { cardId, count }) => { const base = cards.find((c) => c.id === cardId) ?? confirmSpdCard; const targetCard = base ? { ...base, spd: base.spd + count, spdBoost: data.spdBoost } : base; setError(null); setConfirmSpdCard(null); playAcquisitionSe("sr"); setMsg(`「${data.cardName}」のすばやさ+${count}！（スピードグレープ×${data.spdBoost}・強化合計+${data.totalBoost}/10・残り${data.spdFruits}個）`); setFruitCelebrate({ card: targetCard, title: `すばやさ+${count}！`, line: base ? `「${data.cardName}」 すばやさ ${base.spd} → ${base.spd + count}（+${count}）・強化 ${data.totalBoost}/10` : `「${data.cardName}」 スピードグレープ×${data.spdBoost}・${data.totalBoost}/10`, color: "#9333ea", icon: speedGrapeArt, mogumogu: true }); void queryClient.invalidateQueries(); },
    onError: (e) => { setMsg(null); setError(e instanceof Error ? e.message : "スピードグレープの使用に失敗しました"); },
  });
  // nda-fruit-count-v1: 何個使うか選択（所持数・合計+10上限内）
  const fruitQty = (card: Card, owned: number, label: string) => {
    const total = (card.atkBoost ?? 0) + (card.defBoost ?? 0) + (card.spdBoost ?? 0);
    const max = Math.max(1, Math.min(owned, 10 - total));
    const count = Math.min(fruitCount, max);
    const btn = "font-dot flex h-11 w-11 items-center justify-center rounded-full text-[20px] font-black text-[#5a3d05] disabled:opacity-35";
    const btnStyle = { background: "linear-gradient(180deg,#fffdf2,#ffe9a8)", border: "1.5px solid #b98d2f", boxShadow: "0 3px 0 #6e4f08" } as const;
    return (
      <div className="mt-3">
        <p className="font-dot text-[13px] font-black text-[#5a3d05]">何個使う？（所持{owned}個・最大{max}個）</p>
        <div className="mt-1.5 flex items-center justify-center gap-3">
          <button type="button" aria-label="1個減らす" disabled={count <= 1} className={btn} style={btnStyle}
            onClick={() => setFruitCount(Math.max(1, count - 1))}>−</button>
          <span className="font-dot min-w-[64px] text-[26px] font-black text-[#5a3d05]">{count}個</span>
          <button type="button" aria-label="1個増やす" disabled={count >= max} className={btn} style={btnStyle}
            onClick={() => setFruitCount(Math.min(max, count + 1))}>＋</button>
          <button type="button" disabled={count >= max}
            className="font-dot min-h-[40px] rounded-full px-3.5 text-[13px] font-black text-[#5a3d05] disabled:opacity-35" style={btnStyle}
            onClick={() => setFruitCount(max)}>最大</button>
        </div>
        <input type="range" min={1} max={max} step={1} value={count} aria-label="使う個数"
          className="mt-2 w-full" onChange={(e) => setFruitCount(Number(e.target.value))} />
        <p className="mt-1 text-[13px] font-black text-[#7a4a00]">{label}+{count}（強化合計+{total}/10 → +{total + count}/10）</p>
      </div>
    );
  };
  const fruitUseCount = (card: Card, owned: number) =>
    Math.max(1, Math.min(fruitCount, owned, 10 - ((card.atkBoost ?? 0) + (card.defBoost ?? 0) + (card.spdBoost ?? 0))));
  // nda-shop-shelf-v1: 棚＋店員会話方式の商品一覧
  const shopItems = [
    { id: "premium", name: "プレミアムスリーブ", price, owned: seals, unit: "枚", icon: premiumSleeveArt, line: "カードがキラッキラになるスリーブですよ。ホログラムドット柄で、どこでも光るんです。", buy: () => buy.mutate(buyQty), buying: buy.isPending, use: () => setUseKind("sleeve"), useLabel: "使う" },
    { id: "heart", name: "ハートエフェクトスリーブ", price: effectSleevePrice, owned: heartSleeves, unit: "枚", icon: null, line: "大きなピンクのハートがカード全面に浮かんで光りますよ。かわいいでしょう？", buy: () => buyEffectSleeve.mutate({ kind: "heart", count: buyQty }), buying: buyEffectSleeve.isPending, use: () => setUseKind("heart"), useLabel: "装着" },
    { id: "star", name: "スターエフェクトスリーブ", price: effectSleevePrice, owned: starSleeves, unit: "枚", icon: null, line: "金色の星がカード全面に浮かんで光りますよ。主役級の輝きですね。", buy: () => buyEffectSleeve.mutate({ kind: "star", count: buyQty }), buying: buyEffectSleeve.isPending, use: () => setUseKind("star"), useLabel: "装着" },
    { id: "sound", name: "サウンドエフェクトスリーブ", price: effectSleevePrice, owned: soundSleeves, unit: "枚", icon: null, line: "紫の音符がカード全面に浮かんで光りますよ。音楽好きの方におすすめです。", buy: () => buyEffectSleeve.mutate({ kind: "sound", count: buyQty }), buying: buyEffectSleeve.isPending, use: () => setUseKind("sound"), useLabel: "装着" },
    { id: "atk", name: "パワーベリー", price: fruitPrice, owned: fruits, unit: "個", icon: chikaraNoMiArt, line: "食べるとこうげき+1ですよ。かじって食べて強くなれます。強化は合計+10までですからね。", buy: () => buyFruit.mutate(buyQty), buying: buyFruit.isPending, use: () => setUseKind("atk"), useLabel: "使う" },
    { id: "def", name: "カチコチメロン", price: defFruitPrice, owned: defFruits, unit: "個", icon: kachikochiMelonArt, line: "食べるとぼうぎょ+1ですよ。カチコチに固くなれますからね。", buy: () => buyDefFruit.mutate(buyQty), buying: buyDefFruit.isPending, use: () => setUseKind("def"), useLabel: "使う" },
    { id: "spd", name: "スピードグレープ", price: spdFruitPrice, owned: spdFruits, unit: "個", icon: speedGrapeArt, line: "食べるとすばやさ+1ですよ。風みたいに速くなれますからね。", buy: () => buySpdFruit.mutate(buyQty), buying: buySpdFruit.isPending, use: () => setUseKind("spd"), useLabel: "使う" },
    { id: "reset", name: "マッサラサラダ", price: resetFruitPrice, owned: resetFruits, unit: "個", icon: resetNoMiArt, line: "強化分を全部まっさらに戻すサラダですよ。振り直したいときにどうぞ。", buy: () => buyResetFruit.mutate(buyQty), buying: buyResetFruit.isPending, use: () => setUseKind("reset"), useLabel: "使う" },
    { id: "eirei", name: "英霊のしずく", price: eireiDropPrice, owned: eireiDrops, unit: "個", icon: eireiShizukuArt, line: "英霊の力がつまった金色のしずくですよ。Lv1のカードなら1つでLv25ぐらいまで一気に育ちますからね。", buy: () => buyEireiDrop.mutate(buyQty), buying: buyEireiDrop.isPending, use: () => setUseKind("eirei"), useLabel: "使う" },
  ];
  const selectedItem = shopItems.find((i) => i.id === selectedShop) ?? null;
  // nda-rainbow-crystal-v1: 虹色の大結晶はカバンにだけ出す。
  // ショップの棚（shopItems）には入れない＝買えない。
  const bagItems = [...shopItems, { id: "crystal", name: "虹色の大結晶", price: 0, owned: rainbowCrystals, unit: "個", icon: rainbowCrystalArt, line: "", buy: () => {}, buying: false, use: () => setUseKind("crystal"), useLabel: "使う" }];
  const clerkArt = error ? shopClerkSorry : msg ? shopClerkHappy : selectedItem ? shopClerkPresent : shopClerkWelcome;
  const clerkLine = error ?? msg ?? selectedItem?.line ?? "いらっしゃいませ。棚の商品をタップすると、個数を選んで買えますよ。買ったものはカバンから使ってくださいね。";
  const targets = cards.filter(
    (c) => !c.premium && (search.trim() === "" || c.name.includes(search.trim())),
  );
  const premiumCards = cards.filter((c) => c.premium);
  // nda-premium-toggle-v1: プレミアム表示のオンオフ（端末保存）
  const [premiumOff, setPremiumOff] = useState<string[]>(() => { try { const v = JSON.parse(localStorage.getItem("nda-premium-off") || "[]"); return Array.isArray(v) ? v : []; } catch { return []; } });
  const togglePremium = (name: string) => {
    setPremiumOff((prev) => {
      const next = prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name];
      try { localStorage.setItem("nda-premium-off", JSON.stringify(next)); } catch { /* ignore */ }
      window.dispatchEvent(new Event("nda-premium-toggle"));
      return next;
    });
  };
  return (
    <section aria-label={mode === "bag" ? "カバン" : "ショップ"} className={`shop-screen nda-shop-${mode} px-3 pb-6 pt-3 sm:px-4`}>
      <h2 className="font-dot text-[22px] font-black text-[#5a3d05]" style={{ textShadow: "0 1.5px 0 #fff, 0 0 14px rgba(255,233,168,0.9)" }}>
        {mode === "bag" ? "カバン" : "ショップ"}
      </h2>
      {/* nda-surume-deep-v3: ジュエルが何か分からないまま登場させない */}
      <p className="font-dot mt-1 text-[13px] font-bold text-[#6b4d12]">ジュエルはバトルやガチャで集まるゲーム内のお金だよ。ここでお買い物できるよ。</p>
      <p data-nda-shoponly="1" className="font-dot mt-1 text-[13px] font-bold text-[#6b4d12]" style={{ textShadow: "0 1px 0 rgba(255,255,255,0.85)" }}>
        プレミアムスリーブ <span className="text-[16px] font-black text-[#7a5200]">{seals}枚</span>
        <span className="mx-2 text-[#b98d2f]">|</span>
        パワーベリー <span className="text-[16px] font-black text-[#7a5200]">{fruits}個</span>
        <span className="mx-2 text-[#b98d2f]">|</span>
        マッサラサラダ <span className="text-[16px] font-black text-[#7a5200]">{resetFruits}個</span>
        <span className="mx-2 text-[#b98d2f]">|</span>
        カチコチメロン <span className="text-[16px] font-black text-[#7a5200]">{defFruits}個</span>
        <span className="mx-2 text-[#b98d2f]">|</span>
        スピードグレープ <span className="text-[16px] font-black text-[#7a5200]">{spdFruits}個</span>
        <span className="mx-2 text-[#b98d2f]">|</span>
        ハートスリーブ <span className="text-[16px] font-black text-[#7a5200]">{heartSleeves}枚</span>
        <span className="mx-2 text-[#b98d2f]">|</span>
        スタースリーブ <span className="text-[16px] font-black text-[#7a5200]">{starSleeves}枚</span>
        <span className="mx-2 text-[#b98d2f]">|</span>
        サウンドスリーブ <span className="text-[16px] font-black text-[#7a5200]">{soundSleeves}枚</span>
        <span className="mx-2 text-[#b98d2f]">|</span>
        英霊のしずく <span className="text-[16px] font-black text-[#7a5200]">{eireiDrops}個</span>
        <span className="mx-2 text-[#b98d2f]">|</span>
        虹色の大結晶 <span className="text-[16px] font-black text-[#7a5200]">{rainbowCrystals}個</span>
      </p>
      {msg && (
        <p className="font-dot mt-3 rounded-[10px] px-3 py-2 text-[13.5px] font-bold text-[#1e7d32]" role="status"
          style={{ background: "linear-gradient(180deg,#f7fee7,#ecfccb)", border: "1.5px solid #65a30d", boxShadow: "0 2px 0 rgba(101,163,13,0.45)" }}>
          {msg}
        </p>
      )}
      {error && (
        <p className="font-dot mt-3 rounded-[10px] px-3 py-2 text-[13.5px] font-bold text-[#b3261e]" role="alert"
          style={{ background: "linear-gradient(180deg,#fff7ed,#ffe4e0)", border: "1.5px solid #c2410c", boxShadow: "0 2px 0 rgba(194,65,12,0.4)" }}>
          {error}
        </p>
      )}
      {mode === "bag" && (
        <div className="mt-3 rounded-[16px] p-3" style={{ background: "linear-gradient(180deg,#fffdf2,#ffedb8)", border: "2.5px solid #b98d2f", boxShadow: "0 5px 0 #6e4f08" }}>
          <p className="font-dot text-[13px] font-bold text-[#6b4d12]">買ったものはここから使えるよ。選んで、使うカードを決めてね。</p>
          <div className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-5">
            {bagItems.map((item) => (
              <button key={item.id} type="button" disabled={item.owned === 0}
                onClick={() => setUseKind(item.id as typeof useKind)}
                aria-label={`${item.name}を使う（所持${item.owned}${item.unit}）`}
                className="flex flex-col items-center rounded-[12px] px-1 py-2 disabled:opacity-40"
                style={{ background: "linear-gradient(180deg,#fff,#fff3d6)", border: "2px solid #d9b45c", boxShadow: "0 3px 0 rgba(110,79,8,0.55)" }}>
                {item.icon ? <img src={item.icon} alt="" draggable={false} className="h-[54px] w-[54px] object-contain" style={{ filter: "drop-shadow(0 3px 3px rgba(0,0,0,0.35))" }} />
                  : <span className="flex h-[54px] items-center"><EffectSleeveIcon kind={item.id as EffectSleeveKind} size={38} /></span>}
                <span className="font-dot mt-1 text-center text-[11px] font-black leading-tight text-[#5a3d05]">{item.name}</span>
                <span className="font-dot text-[11px] font-black text-[#7a5200]">×{item.owned}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* nda-shop-shelf-v3: 棚はショップのみ（カバンには出さない）。画面いっぱいの棚レイアウト */}
      {mode === "shop" && (
      <div data-nda-shelf="1" className="nda-shop-shelf-v3 relative mt-3 overflow-hidden rounded-[16px]" style={{ border: "3px solid #6e4f08", boxShadow: "0 6px 0 #4a3405, 0 14px 28px rgba(74,52,5,0.35)" }}>
        <img src={shopInteriorArt} alt="" aria-hidden="true" draggable={false} className="absolute inset-0 h-full w-full object-cover" style={{ imageRendering: "pixelated" }} />
        <div aria-hidden="true" className="nda-shop-awning" />
        <p aria-hidden="true" className="font-dot nda-shop-sign">ミリアのお店</p>
        <span aria-hidden="true" className="nda-shop-lantern nda-shop-lantern--l" />
        <span aria-hidden="true" className="nda-shop-lantern nda-shop-lantern--r" />
        <div className="nda-shop-shelf-inner relative flex flex-col px-2.5 pb-3 pt-10 sm:px-4">
          {/* 棚：上段5・下段4、商品名と価格つき */}
          {[shopItems.slice(0, 5), shopItems.slice(5)].map((row, ri) => (
            <div key={ri} className={ri === 0 ? "" : "mt-1"}>
              <div className="grid" style={{ gridTemplateColumns: `repeat(${row.length}, minmax(0,1fr))` }}>
                {row.map((item) => (
                  <button key={item.id} type="button" aria-label={`${item.name} ${item.price.toLocaleString()}ジュエル 所持${item.owned}${item.unit}`}
                    onClick={() => { setMsg(null); setError(null); setBuyQty(1); setSelectedShop(item.id); }}
                    className="flex min-w-0 flex-col items-center px-0.5">
                    <span className="nda-shelf-item-icon flex h-[54px] w-[54px] items-center justify-center rounded-[10px] sm:h-[64px] sm:w-[64px]"
                      style={{ background: selectedShop === item.id ? "rgba(255,233,168,0.95)" : "rgba(255,248,230,0.88)", border: selectedShop === item.id ? "3px solid #f4c92f" : "2px solid rgba(110,79,8,0.65)", boxShadow: selectedShop === item.id ? "0 0 18px rgba(244,201,47,0.95)" : "0 4px 8px rgba(0,0,0,0.45)", transform: selectedShop === item.id ? "translateY(-4px) scale(1.1)" : undefined, transition: "transform 0.18s ease" }}>
                      {item.icon ? <img src={item.icon} alt="" draggable={false} className="nda-shelf-item-img h-[48px] w-[48px] object-contain sm:h-[56px] sm:w-[56px]" style={{ filter: "drop-shadow(0 3px 3px rgba(0,0,0,0.4))" }} />
                        : <EffectSleeveIcon kind={item.id as EffectSleeveKind} size={36} />}
                    </span>
                    <span className="nda-shelf-item-name font-dot mt-1 w-full truncate text-center text-[10px] font-black leading-tight text-[#ffe9a8]" style={{ textShadow: "0 1.5px 0 #000, 0 0 6px rgba(0,0,0,0.8)" }}>{item.name}</span>
                    <span className="nda-shelf-item-price font-dot rounded-full px-1.5 text-[10.5px] font-black text-[#ffe9a8]" style={{ background: "rgba(20,12,4,0.78)" }}>{item.price.toLocaleString()}ジュエル・所持{item.owned}</span>
                  </button>
                ))}
              </div>
              <div aria-hidden="true" className="nda-shelf-plank mx-1 mt-1 h-[10px] rounded-[3px]" style={{ background: "linear-gradient(180deg,#a9743a,#6e451c)", boxShadow: "0 4px 6px rgba(0,0,0,0.55), inset 0 2px 0 rgba(255,220,160,0.6)" }} />
            </div>
          ))}
          {/* 店員＋会話（棚と被らない下段） */}
          <div className="nda-shop-clerk-row mt-3 flex items-end gap-2">
            <img src={clerkArt} alt="店員" draggable={false} className="nda-shop-clerk-img h-[148px] shrink-0 object-contain sm:h-[168px]"
              style={{ filter: "drop-shadow(0 6px 8px rgba(0,0,0,0.55))", animation: "nda-shop-clerk-bob 2.6s ease-in-out infinite" }} />
            <div className="nda-shop-clerk-window min-w-0 flex-1 rounded-[14px] px-3.5 py-2.5"
              style={{ background: "linear-gradient(180deg,#fffdf2,#ffedb8)", border: "2.5px solid #6e4f08", boxShadow: "0 4px 0 rgba(74,52,5,0.8)" }} role="status" aria-live="polite">
              <p className="font-dot text-[11px] font-black text-[#b98d2f]">店員ミリア</p>
              <p key={clerkLine} className="font-dot text-[13.5px] font-bold leading-snug text-[#5a3d05]" style={{ animation: "nda-shop-line-in 0.35s ease-out both" }}>{clerkLine}</p>
              {selectedItem && (
              <p className="nda-shop-wallet font-dot mt-1 text-[13px] font-black text-[#7a5200]">
                <img src={cpCoinArt} alt="" aria-hidden="true" draggable={false} className="mr-1 inline-block h-[18px] w-[18px] align-[-3px] object-contain" />
                所持 {coins.toLocaleString()}ジュエル
              </p>
              )}
              {selectedItem && (
                <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-[#b98d2f]/40 pt-2">
                  <p className="font-dot min-w-0 flex-1 text-[13px] font-black text-[#5a3d05]">{selectedItem.name}　{selectedItem.price.toLocaleString()}ジュエル（所持{selectedItem.owned}{selectedItem.unit}）</p>
                  {(() => { const maxQty = Math.max(1, Math.min(99, Math.floor(coins / Math.max(1, selectedItem.price)))); const qty = Math.min(buyQty, maxQty); const qbtn = "font-dot flex h-10 w-10 items-center justify-center rounded-full text-[19px] font-black text-[#5a3d05] disabled:opacity-35"; const qstyle = { background: "linear-gradient(180deg,#fffdf2,#ffe9a8)", border: "1.5px solid #b98d2f", boxShadow: "0 3px 0 #6e4f08" } as const; return (
                    <span className="flex shrink-0 items-center gap-1.5" aria-label="購入個数">
                      <button type="button" aria-label="購入個数を1つ減らす" disabled={qty <= 1 || selectedItem.buying} className={qbtn} style={qstyle} onClick={() => setBuyQty(Math.max(1, qty - 1))}>−</button>
                      <span className="font-dot min-w-[52px] text-center text-[17px] font-black text-[#5a3d05]">{qty}{selectedItem.unit}</span>
                      <button type="button" aria-label="購入個数を1つ増やす" disabled={qty >= maxQty || selectedItem.buying} className={qbtn} style={qstyle} onClick={() => setBuyQty(Math.min(maxQty, qty + 1))}>＋</button>
                      <button type="button" aria-label="買える最大個数にする" disabled={qty >= maxQty || selectedItem.buying} className="font-dot min-h-[40px] rounded-full px-3 text-[12.5px] font-black text-[#5a3d05] disabled:opacity-35" style={qstyle} onClick={() => setBuyQty(maxQty)}>最大</button>
                    </span> ); })()}
                  <button type="button" disabled={selectedItem.buying || coins < selectedItem.price} onClick={selectedItem.buy}
                    aria-label={`${selectedItem.name}を${Math.min(buyQty, Math.max(1, Math.floor(coins / Math.max(1, selectedItem.price))))}${selectedItem.unit}買う`}
                    className="nda-shop-buy-btn font-dot shrink-0 rounded-[10px] px-5 py-2 text-[15px] font-black disabled:opacity-45"
                    style={{ background: "linear-gradient(180deg,#ffe27a,#f4c92f 55%,#c98f00)", color: "#5a3a00", border: "1.5px solid #8a5a00", boxShadow: "0 3px 0 #8a5a00" }}>
                    {selectedItem.buying ? "購入中…" : coins < selectedItem.price ? "ジュエル不足" : `${(selectedItem.price * Math.min(buyQty, Math.max(1, Math.floor(coins / Math.max(1, selectedItem.price))))).toLocaleString()}ジュエルで買う`}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      )}

      <div
        data-nda-shoponly="1" className="mt-4 flex items-center gap-3 rounded-[14px] p-3 sm:gap-4 sm:p-4"
        style={{
          background: "radial-gradient(rgba(185,141,47,0.14) 1.5px, transparent 1.7px) 0 0 / 12px 12px, linear-gradient(135deg,#fffdf2,#ffedb8 55%,#ffe1f0)",
          border: "2px solid #b98d2f",
          boxShadow: "0 4px 0 #6e4f08, 0 10px 24px rgba(110,79,8,0.28), inset 0 1.5px 0 #fff",
        }}
      >
        <span aria-hidden="true" className="premium-sleeve-shop-art relative block h-[92px] w-[66px] shrink-0 overflow-hidden rounded-[8px] sm:h-[104px] sm:w-[74px]"
          style={{ border: "2px solid rgba(90,58,0,0.9)", boxShadow: "0 0 22px rgba(240,98,146,0.65), 0 6px 14px rgba(0,0,0,0.35)", transform: "rotate(-6deg)", background: "#0a0a14" }}>
          <img src={premiumSleeveArt} alt="" className="absolute inset-0 h-full w-full object-cover" draggable={false} />
          <span className="absolute inset-0" style={{ background: "linear-gradient(115deg, rgba(255,255,255,0.35), transparent 45%, rgba(255,255,255,0.18) 75%, transparent)" }} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-dot text-[17px] font-black leading-tight text-[#5a3d05]" style={{ textShadow: "0 1px 0 #fff" }}>プレミアムスリーブ</p>
          <p className="mt-1 text-[12.5px] font-bold leading-relaxed text-[#6b4d12]">
            カードを入れるとプレミアム化！ホログラムドット柄のスリーブで、どこでもキラキラ光る。
          </p>
          <p className="font-dot mt-1 text-[15px] font-black text-[#7a5200]">{price.toLocaleString()}ジュエル</p>
        </div>
        <button
          type="button"
          disabled={buy.isPending || coins < price}
          onClick={() => buy.mutate(1)}
          aria-label={`プレミアムスリーブを${price.toLocaleString()}ジュエルで買う`}
          className="font-dot shrink-0 rounded-[10px] px-3 py-2.5 text-[15px] font-black disabled:opacity-45 sm:px-5"
          style={{
            background: "linear-gradient(180deg,#ffe9a8,#f4c92f 55%,#c98f00)",
            color: "#5a3a00",
            border: "1.5px solid #8a5a00",
            boxShadow: "0 3px 0 #8a5a00, 0 0 14px rgba(244,201,47,0.55)",
          }}
        >
          {buy.isPending ? "購入中…" : coins < price ? "ジュエル不足" : "買う"}
        </button>
        <button type="button" disabled={seals === 0} onClick={() => setUseKind("sleeve")} data-nda-use="1" aria-label="使うカードを選ぶ" className="font-dot shrink-0 rounded-[10px] px-3 py-2.5 text-[15px] font-black text-white disabled:opacity-40 sm:px-5" style={{ background: "linear-gradient(180deg,#7ac7ff,#2f7bff 55%,#1d4ed8)", border: "1.5px solid #1e3a8a", boxShadow: "0 3px 0 #1e3a8a", textShadow: "0 1.5px 0 rgba(10,20,80,0.7)" }}>使う</button>
      </div>


      {/* nda-effect-sleeve-v1 / nda-sound-sleeve-v1: エフェクトスリーブ ハート/スター/サウンド各3000ジュエル */}
      {([
        { kind: "heart" as const, name: "ハートエフェクトスリーブ", owned: heartSleeves, bg: "linear-gradient(135deg,#fffdf2,#ffe1ee 55%,#ffc2d6)", glow: "rgba(255,77,126,0.65)", btn: "linear-gradient(180deg,#ff8fb3,#ff4d7e 55%,#c2184f)", btnBorder: "#7a0f35", desc: "カードに装着すると、大きなピンクのハートの輪郭がカード全面に浮かんで光る。コレクションでもバトルでも見えるよ。" },
        { kind: "star" as const, name: "スターエフェクトスリーブ", owned: starSleeves, bg: "linear-gradient(135deg,#fffdf2,#fff3b0 55%,#ffe27a)", glow: "rgba(255,210,31,0.7)", btn: "linear-gradient(180deg,#ffe27a,#f4c92f 55%,#c98f00)", btnBorder: "#8a5a00", desc: "カードに装着すると、大きな金色の星の輪郭がカード全面に浮かんで光る。コレクションでもバトルでも見えるよ。" },
        { kind: "sound" as const, name: "サウンドエフェクトスリーブ", owned: soundSleeves, bg: "linear-gradient(135deg,#fffdf2,#f3e8ff 55%,#e9d5ff)", glow: "rgba(168,85,247,0.72)", btn: "linear-gradient(180deg,#c084fc,#9333ea 55%,#6b21a8)", btnBorder: "#4c1d95", desc: "カードに装着すると、さまざまな形の大きな紫の音符の輪郭がカード全面に浮かんで光る。コレクションでもバトルでも見えるよ。" },
      ]).map((item) => (
        <div key={item.kind} data-nda-shoponly="1" className="mt-4 flex items-center gap-3 rounded-[14px] p-3 sm:gap-4 sm:p-4"
          style={{ background: `radial-gradient(rgba(185,141,47,0.14) 1.5px, transparent 1.7px) 0 0 / 12px 12px, ${item.bg}`, border: "2px solid #b98d2f", boxShadow: "0 4px 0 #6e4f08, 0 10px 24px rgba(110,79,8,0.28), inset 0 1.5px 0 #fff" }}>
          <span aria-hidden="true" className="relative block h-[92px] w-[66px] shrink-0 overflow-hidden rounded-[8px] sm:h-[104px] sm:w-[74px]"
            style={{ border: "2px solid rgba(90,58,0,0.9)", boxShadow: `0 0 22px ${item.glow}, 0 6px 14px rgba(0,0,0,0.35)`, transform: item.kind === "heart" ? "rotate(-5deg)" : item.kind === "star" ? "rotate(5deg)" : "rotate(-3deg)", background: item.kind === "heart" ? "linear-gradient(160deg,#3a0a22,#7a103f 55%,#2a0618)" : item.kind === "star" ? "linear-gradient(160deg,#2a2103,#7a5a00 55%,#1c1502)" : "linear-gradient(160deg,#1e1033,#581c87 55%,#150826)" }}>
            <span className="absolute inset-0 flex items-center justify-center"><EffectSleeveIcon kind={item.kind} size={40} /></span>
            <EffectSleeveOverlay kind={item.kind} small />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-dot text-[17px] font-black leading-tight text-[#5a3d05]" style={{ textShadow: "0 1px 0 #fff" }}>{item.name}</p>
            <p className="mt-1 text-[12.5px] font-bold leading-relaxed text-[#6b4d12]">{item.desc}</p>
            <p className="font-dot mt-1 text-[15px] font-black text-[#7a5200]">{effectSleevePrice.toLocaleString()}ジュエル<span className="ml-2 text-[12px]">所持 {item.owned}枚</span></p>
          </div>
          <button type="button" disabled={buyEffectSleeve.isPending || coins < effectSleevePrice}
            onClick={() => buyEffectSleeve.mutate({ kind: item.kind, count: 1 })}
            aria-label={`${item.name}を${effectSleevePrice.toLocaleString()}ジュエルで買う`}
            className="font-dot shrink-0 rounded-[10px] px-3 py-2.5 text-[15px] font-black text-white disabled:opacity-45 sm:px-5"
            style={{ background: item.btn, border: `1.5px solid ${item.btnBorder}`, boxShadow: `0 3px 0 ${item.btnBorder}, 0 0 14px ${item.glow}`, textShadow: "0 1.5px 0 rgba(0,0,0,0.45)" }}>
            {buyEffectSleeve.isPending ? "購入中…" : coins < effectSleevePrice ? "ジュエル不足" : "買う"}
          </button>
          <button type="button" disabled={item.owned === 0} onClick={() => setUseKind(item.kind)} data-nda-use="1"
            aria-label={`${item.name}を装着するカードを選ぶ`}
            className="font-dot shrink-0 rounded-[10px] px-3 py-2.5 text-[15px] font-black text-white disabled:opacity-40 sm:px-5"
            style={{ background: "linear-gradient(180deg,#7ac7ff,#2f7bff 55%,#1d4ed8)", border: "1.5px solid #1e3a8a", boxShadow: "0 3px 0 #1e3a8a", textShadow: "0 1.5px 0 rgba(10,20,80,0.7)" }}>装着</button>
        </div>
      ))}

      <div
        data-nda-shoponly="1" className="mt-4 flex items-center gap-3 rounded-[14px] p-3 sm:gap-4 sm:p-4"
        style={{
          background: "radial-gradient(rgba(185,141,47,0.14) 1.5px, transparent 1.7px) 0 0 / 12px 12px, linear-gradient(135deg,#fffdf2,#ffe3d6 55%,#ffd6d6)",
          border: "2px solid #b98d2f",
          boxShadow: "0 4px 0 #6e4f08, 0 10px 24px rgba(110,79,8,0.28), inset 0 1.5px 0 #fff",
        }}
      >
        <span aria-hidden="true" className="relative block h-[84px] w-[84px] shrink-0 sm:h-[96px] sm:w-[96px]"> {/* nda-shop-fruit-icon-v1 立体ドット絵・カード枠なし */}
          <img src={chikaraNoMiArt} alt="" className="absolute inset-0 h-full w-full object-contain" style={{ filter: "drop-shadow(0 6px 8px rgba(0,0,0,0.35))" }} draggable={false} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-dot text-[17px] font-black leading-tight text-[#5a3d05]" style={{ textShadow: "0 1px 0 #fff" }}>パワーベリー</p>
          <p className="mt-1 text-[12.5px] font-bold leading-relaxed text-[#6b4d12]">
            カードに使うとこうげき+1。ステータス強化はこうげき・ぼうぎょ・すばやさ合わせて+10まで。
          </p>
          <p className="font-dot mt-1 text-[15px] font-black text-[#7a5200]">{fruitPrice.toLocaleString()}ジュエル</p>
        </div>
        <button
          type="button"
          disabled={buyFruit.isPending || coins < fruitPrice}
          onClick={() => buyFruit.mutate(1)}
          aria-label={`パワーベリーを${fruitPrice.toLocaleString()}ジュエルで買う`}
          className="font-dot shrink-0 rounded-[10px] px-3 py-2.5 text-[15px] font-black disabled:opacity-45 sm:px-5"
          style={{ background: "linear-gradient(180deg,#ffb26b,#f4532a 55%,#c22e0c)", color: "#fff", border: "1.5px solid #8a2a08", boxShadow: "0 3px 0 #8a2a08, 0 0 14px rgba(244,83,42,0.55)", textShadow: "0 1.5px 0 rgba(90,26,0,0.7)" }}
        >
          {buyFruit.isPending ? "購入中…" : coins < fruitPrice ? "ジュエル不足" : "買う"}
        </button>
        <button type="button" disabled={fruits === 0} onClick={() => setUseKind("atk")} data-nda-use="1" aria-label="使うカードを選ぶ" className="font-dot shrink-0 rounded-[10px] px-3 py-2.5 text-[15px] font-black text-white disabled:opacity-40 sm:px-5" style={{ background: "linear-gradient(180deg,#7ac7ff,#2f7bff 55%,#1d4ed8)", border: "1.5px solid #1e3a8a", boxShadow: "0 3px 0 #1e3a8a", textShadow: "0 1.5px 0 rgba(10,20,80,0.7)" }}>使う</button>
      </div>
      <h3 data-nda-use="1" className="font-dot mt-6 text-[16px] font-black text-[#5a3d05]" style={{ textShadow: "0 1.5px 0 #fff, 0 0 12px rgba(255,233,168,0.9)" }}>
        パワーベリーを使うカード{fruits > 0 ? `（あと${fruits}個使える）` : ""}
      </h3>
      {fruits === 0 && (
        <p className="mt-1 text-[12.5px] font-bold text-[#6b4d12]">まずパワーベリーを買ってね。買ったらここでカードを選んで使えるよ。</p>
      )}
      <div data-nda-use="1" className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-6">
        {cards.filter((c) => c.classId !== "item" && (search.trim() === "" || c.name.includes(search.trim()))).slice(0, 60).map((card) => {
          const total = (card.atkBoost ?? 0) + (card.defBoost ?? 0) + (card.spdBoost ?? 0);
          return (
            <button key={card.id} type="button" disabled={fruits === 0 || applyFruit.isPending || total >= 10}
              onClick={() => { setFruitCount(1); setConfirmFruitCard(card); }}
              aria-label={`「${card.name}」にパワーベリーを使う（強化合計+${total}/10）`}
              className="block text-left disabled:opacity-60">
              <CardTile fighter={card} />
              <p className="font-dot mt-0.5 text-center text-[11px] font-black text-[#8c3a08]">強化 +{total}/10</p>
            </button>
          );
        })}
      </div>


      <div data-nda-shoponly="1" className="nda-shop-reset mt-4 flex items-center gap-3 rounded-[14px] p-3 sm:gap-4 sm:p-4"
        style={{ background: "linear-gradient(135deg,#fffdf2,#dff3ff 55%,#e6e0ff)", border: "2px solid #b98d2f", boxShadow: "0 4px 0 #6e4f08, inset 0 1.5px 0 #fff" }}>
        <span aria-hidden="true" className="relative block h-[84px] w-[84px] shrink-0 sm:h-[96px] sm:w-[96px]"> {/* nda-shop-fruit-icon-v1 立体ドット絵・カード枠なし */}
          <img src={resetNoMiArt} alt="" className="absolute inset-0 h-full w-full object-contain" style={{ filter: "drop-shadow(0 6px 8px rgba(0,0,0,0.35))" }} draggable={false} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-dot text-[17px] font-black leading-tight text-[#5a3d05]">マッサラサラダ</p>
          <p className="mt-1 text-[12.5px] font-bold leading-relaxed text-[#6b4d12]">カードに使うとステータス強化分が全部元に戻る。アイコンと数の表示もなくなる。</p>
          <p className="font-dot mt-1 text-[15px] font-black text-[#7a5200]">{resetFruitPrice.toLocaleString()}ジュエル</p>
        </div>
        <button type="button" disabled={buyResetFruit.isPending || coins < resetFruitPrice} onClick={() => buyResetFruit.mutate(1)}
          aria-label={`マッサラサラダを${resetFruitPrice.toLocaleString()}ジュエルで買う`}
          className="font-dot shrink-0 rounded-[10px] px-3 py-2.5 text-[15px] font-black text-white disabled:opacity-45 sm:px-5"
          style={{ background: "linear-gradient(180deg,#7dd3fc,#0284c7 55%,#075985)", border: "1.5px solid #0c4a6e", boxShadow: "0 3px 0 #0c4a6e" }}>
          {buyResetFruit.isPending ? "購入中…" : coins < resetFruitPrice ? "ジュエル不足" : "買う"}
        </button>
        <button type="button" disabled={resetFruits === 0} onClick={() => setUseKind("reset")} data-nda-use="1" aria-label="使うカードを選ぶ" className="font-dot shrink-0 rounded-[10px] px-3 py-2.5 text-[15px] font-black text-white disabled:opacity-40 sm:px-5" style={{ background: "linear-gradient(180deg,#7ac7ff,#2f7bff 55%,#1d4ed8)", border: "1.5px solid #1e3a8a", boxShadow: "0 3px 0 #1e3a8a", textShadow: "0 1.5px 0 rgba(10,20,80,0.7)" }}>使う</button>
      </div>
      <h3 data-nda-use="1" className="font-dot mt-6 text-[16px] font-black text-[#5a3d05]">マッサラサラダを使うカード{resetFruits > 0 ? `（あと${resetFruits}個使える）` : ""}</h3>
      <div data-nda-use="1" className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-6">
        {cards.filter((c) => ((c.atkBoost ?? 0) + (c.defBoost ?? 0) + (c.spdBoost ?? 0)) > 0 && (search.trim() === "" || c.name.includes(search.trim()))).map((card) => (
          <button key={card.id} type="button" disabled={resetFruits === 0 || applyResetFruit.isPending}
            onClick={() => setConfirmResetCard(card)} aria-label={`「${card.name}」にマッサラサラダを使う`}
            className="block text-left disabled:opacity-60">
            <CardTile fighter={card} />
            <p className="font-dot mt-0.5 text-center text-[11px] font-black text-[#075985]">強化 +{(card.atkBoost ?? 0) + (card.defBoost ?? 0) + (card.spdBoost ?? 0)}/10</p>
          </button>
        ))}
      </div>
      {cards.every((c) => ((c.atkBoost ?? 0) + (c.defBoost ?? 0) + (c.spdBoost ?? 0)) === 0) && (
        <p className="mt-1 text-[12.5px] font-bold text-[#6b4d12]">まだ強化したカードがないよ。</p>
      )}


      <div data-nda-shoponly="1" className="mt-4 flex items-center gap-3 rounded-[14px] p-3 sm:gap-4 sm:p-4"
        style={{ background: "linear-gradient(135deg,#fffdf2,#dcfce7 55%,#bbf7d0)", border: "2px solid #b98d2f", boxShadow: "0 4px 0 #6e4f08, inset 0 1.5px 0 #fff" }}>
        <span aria-hidden="true" className="relative block h-[84px] w-[84px] shrink-0 sm:h-[96px] sm:w-[96px]"> {/* nda-shop-fruit-icon-v1 立体ドット絵・カード枠なし */}
          <img src={kachikochiMelonArt} alt="" className="absolute inset-0 h-full w-full object-contain" style={{ filter: "drop-shadow(0 6px 8px rgba(0,0,0,0.35))" }} draggable={false} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-dot text-[17px] font-black leading-tight text-[#5a3d05]">カチコチメロン</p>
          <p className="mt-1 text-[12.5px] font-bold leading-relaxed text-[#6b4d12]">カードに使うとぼうぎょ+1。ステータス強化はこうげき・ぼうぎょ・すばやさ合わせて+10まで。</p>
          <p className="font-dot mt-1 text-[15px] font-black text-[#7a5200]">{defFruitPrice.toLocaleString()}ジュエル</p>
        </div>
        <button type="button" disabled={buyDefFruit.isPending || coins < defFruitPrice} onClick={() => buyDefFruit.mutate(1)}
          aria-label={`カチコチメロンを${defFruitPrice.toLocaleString()}ジュエルで買う`}
          className="font-dot shrink-0 rounded-[10px] px-3 py-2.5 text-[15px] font-black text-white disabled:opacity-45 sm:px-5"
          style={{ background: "linear-gradient(180deg,#4ade80,#16a34a 55%,#166534)", border: "1.5px solid #14532d", boxShadow: "0 3px 0 #14532d" }}>
          {buyDefFruit.isPending ? "購入中…" : coins < defFruitPrice ? "ジュエル不足" : "買う"}
        </button>
        <button type="button" disabled={defFruits === 0} onClick={() => setUseKind("def")} data-nda-use="1" aria-label="使うカードを選ぶ" className="font-dot shrink-0 rounded-[10px] px-3 py-2.5 text-[15px] font-black text-white disabled:opacity-40 sm:px-5" style={{ background: "linear-gradient(180deg,#7ac7ff,#2f7bff 55%,#1d4ed8)", border: "1.5px solid #1e3a8a", boxShadow: "0 3px 0 #1e3a8a", textShadow: "0 1.5px 0 rgba(10,20,80,0.7)" }}>使う</button>
      </div>
      <h3 data-nda-use="1" className="font-dot mt-6 text-[16px] font-black text-[#5a3d05]">カチコチメロンを使うカード{defFruits > 0 ? `（あと${defFruits}個使える）` : ""}</h3>
      {defFruits === 0 && <p className="mt-1 text-[12.5px] font-bold text-[#6b4d12]">まずカチコチメロンを買ってね。</p>}
      <div data-nda-use="1" className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-6">
        {cards.filter((c) => c.classId !== "item" && (search.trim() === "" || c.name.includes(search.trim()))).slice(0, 60).map((card) => {
          const total = (card.atkBoost ?? 0) + (card.defBoost ?? 0) + (card.spdBoost ?? 0);
          return (
            <button key={card.id} type="button" disabled={defFruits === 0 || applyDefFruit.isPending || total >= 10}
              onClick={() => { setFruitCount(1); setConfirmDefCard(card); }} aria-label={`「${card.name}」にカチコチメロンを使う（強化合計+${total}/10）`}
              className="block text-left disabled:opacity-60">
              <CardTile fighter={card} />
              <p className="font-dot mt-0.5 text-center text-[11px] font-black text-[#166534]">強化 +{total}/10</p>
            </button>
          );
        })}
      </div>


      <div data-nda-shoponly="1" className="mt-4 flex items-center gap-3 rounded-[14px] p-3 sm:gap-4 sm:p-4"
        style={{ background: "linear-gradient(135deg,#fffdf2,#f3e8ff 55%,#e9d5ff)", border: "2px solid #b98d2f", boxShadow: "0 4px 0 #6e4f08, inset 0 1.5px 0 #fff" }}>
        <span aria-hidden="true" className="relative block h-[84px] w-[84px] shrink-0 sm:h-[96px] sm:w-[96px]"> {/* nda-shop-fruit-icon-v1 立体ドット絵・カード枠なし */}
          <img src={speedGrapeArt} alt="" className="absolute inset-0 h-full w-full object-contain" style={{ filter: "drop-shadow(0 6px 8px rgba(0,0,0,0.35))" }} draggable={false} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-dot text-[17px] font-black leading-tight text-[#5a3d05]">スピードグレープ</p>
          <p className="mt-1 text-[12.5px] font-bold leading-relaxed text-[#6b4d12]">カードに使うとすばやさ+1。ステータス強化はこうげき・ぼうぎょ・すばやさ合わせて+10まで。</p>
          <p className="font-dot mt-1 text-[15px] font-black text-[#7a5200]">{spdFruitPrice.toLocaleString()}ジュエル</p>
        </div>
        <button type="button" disabled={buySpdFruit.isPending || coins < spdFruitPrice} onClick={() => buySpdFruit.mutate(1)}
          aria-label={`スピードグレープを${spdFruitPrice.toLocaleString()}ジュエルで買う`}
          className="font-dot shrink-0 rounded-[10px] px-3 py-2.5 text-[15px] font-black text-white disabled:opacity-45 sm:px-5"
          style={{ background: "linear-gradient(180deg,#c084fc,#9333ea 55%,#6b21a8)", border: "1.5px solid #581c87", boxShadow: "0 3px 0 #581c87" }}>
          {buySpdFruit.isPending ? "購入中…" : coins < spdFruitPrice ? "ジュエル不足" : "買う"}
        </button>
        <button type="button" disabled={spdFruits === 0} onClick={() => setUseKind("spd")} data-nda-use="1" aria-label="使うカードを選ぶ" className="font-dot shrink-0 rounded-[10px] px-3 py-2.5 text-[15px] font-black text-white disabled:opacity-40 sm:px-5" style={{ background: "linear-gradient(180deg,#7ac7ff,#2f7bff 55%,#1d4ed8)", border: "1.5px solid #1e3a8a", boxShadow: "0 3px 0 #1e3a8a", textShadow: "0 1.5px 0 rgba(10,20,80,0.7)" }}>使う</button>
      </div>
      {/* nda-eirei-shizuku-v1: 英霊のしずく */}
      <div data-nda-shoponly="1" className="mt-4 flex items-center gap-3 rounded-[14px] p-3 sm:gap-4 sm:p-4"
        style={{ background: "radial-gradient(rgba(185,141,47,0.14) 1.5px, transparent 1.7px) 0 0 / 12px 12px, linear-gradient(135deg,#fffdf2,#ffedb8 55%,#ffe9a8)", border: "2px solid #b98d2f", boxShadow: "0 4px 0 #6e4f08, 0 10px 24px rgba(110,79,8,0.28), inset 0 1.5px 0 #fff" }}>
        <span aria-hidden="true" className="relative block h-[84px] w-[84px] shrink-0 sm:h-[96px] sm:w-[96px]">
          <img src={eireiShizukuArt} alt="" className="absolute inset-0 h-full w-full object-contain" style={{ filter: "drop-shadow(0 6px 10px rgba(217,154,0,0.55))" }} draggable={false} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-dot text-[17px] font-black leading-tight text-[#5a3d05]" style={{ textShadow: "0 1px 0 #fff" }}>英霊のしずく</p>
          <p className="mt-1 text-[12.5px] font-bold leading-relaxed text-[#6b4d12]">モンスターに使うと大量の経験値が入る。Lv1のカードなら1つでLv25ぐらいまで一気に育つよ。</p>
          <p className="font-dot mt-1 text-[15px] font-black text-[#7a5200]">{eireiDropPrice.toLocaleString()}ジュエル<span className="ml-2 text-[12px]">所持 {eireiDrops}個</span></p>
        </div>
        <button type="button" disabled={buyEireiDrop.isPending || coins < eireiDropPrice} onClick={() => buyEireiDrop.mutate(1)}
          aria-label={`英霊のしずくを${eireiDropPrice.toLocaleString()}ジュエルで買う`}
          className="font-dot shrink-0 rounded-[10px] px-3 py-2.5 text-[15px] font-black disabled:opacity-45 sm:px-5"
          style={{ background: "linear-gradient(180deg,#ffe27a,#f4c92f 55%,#c98f00)", color: "#5a3a00", border: "1.5px solid #8a5a00", boxShadow: "0 3px 0 #8a5a00, 0 0 14px rgba(244,201,47,0.65)" }}>
          {buyEireiDrop.isPending ? "購入中…" : coins < eireiDropPrice ? "ジュエル不足" : "買う"}
        </button>
        <button type="button" disabled={eireiDrops === 0} onClick={() => setUseKind("eirei")} data-nda-use="1" aria-label="使うカードを選ぶ" className="font-dot shrink-0 rounded-[10px] px-3 py-2.5 text-[15px] font-black text-white disabled:opacity-40 sm:px-5" style={{ background: "linear-gradient(180deg,#7ac7ff,#2f7bff 55%,#1d4ed8)", border: "1.5px solid #1e3a8a", boxShadow: "0 3px 0 #1e3a8a", textShadow: "0 1.5px 0 rgba(10,20,80,0.7)" }}>使う</button>
      </div>

      <h3 data-nda-use="1" className="font-dot mt-6 text-[16px] font-black text-[#5a3d05]">スピードグレープを使うカード{spdFruits > 0 ? `（あと${spdFruits}個使える）` : ""}</h3>
      {spdFruits === 0 && <p className="mt-1 text-[12.5px] font-bold text-[#6b4d12]">まずスピードグレープを買ってね。</p>}
      <div data-nda-use="1" className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-6">
        {cards.filter((c) => c.classId !== "item" && (search.trim() === "" || c.name.includes(search.trim()))).slice(0, 60).map((card) => {
          const total = (card.atkBoost ?? 0) + (card.defBoost ?? 0) + (card.spdBoost ?? 0);
          return (
            <button key={card.id} type="button" disabled={spdFruits === 0 || applySpdFruit.isPending || total >= 10}
              onClick={() => { setFruitCount(1); setConfirmSpdCard(card); }} aria-label={`「${card.name}」にスピードグレープを使う（強化合計+${total}/10）`}
              className="block text-left disabled:opacity-60">
              <CardTile fighter={card} />
              <p className="font-dot mt-0.5 text-center text-[11px] font-black text-[#6b21a8]">強化 +{total}/10</p>
            </button>
          );
        })}
      </div>

      <h3 data-nda-use="1" className="font-dot mt-6 text-[16px] font-black text-[#5a3d05]" style={{ textShadow: "0 1.5px 0 #fff, 0 0 12px rgba(255,233,168,0.9)" }}>
        スリーブに入れるカード{seals > 0 ? `（あと${seals}枚入れられる）` : ""}
      </h3>
      {seals === 0 && (
        <p className="mt-1 text-[12.5px] font-bold text-[#6b4d12]" style={{ textShadow: "0 1px 0 rgba(255,255,255,0.85)" }}>まずプレミアムスリーブを買ってね。買ったらここでカードを選んで入れられるよ。</p>
      )}
      <label data-nda-use="1" className="mt-3 block">
        <span className="sr-only">カード名で検索</span>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="カード名で検索"
          aria-label="カード名で検索"
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          enterKeyHint="search"
          className="font-dot w-full rounded-[10px] px-3 py-2 text-[14px] font-bold text-[#3a2c08] placeholder:text-[#9a7b3a]"
          style={{ background: "radial-gradient(rgba(185,141,47,0.12) 1.5px, transparent 1.7px) 0 0 / 12px 12px, linear-gradient(#fffdf2,#fff6dd)", border: "2px solid #b98d2f", boxShadow: "inset 0 2px 6px rgba(138,106,36,0.22)", caretColor: "#b96f06" }}
        />
      </label>
      {targets.length === 0 ? (
        <p className="font-dot mt-4 text-center text-[13px] font-bold text-[#6b4d12]" style={{ textShadow: "0 1px 0 rgba(255,255,255,0.85)" }}>
          {cards.length === 0 ? "カードがまだないよ。ガチャしてね" : "入れられるカードがないよ（全部プレミアム化済みか、検索に合わない）"}
        </p>
      ) : (
        <div data-nda-use="1" className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-6">
          {targets.slice(0, 60).map((card) => (
            <button
              key={card.id}
              type="button"
              disabled={seals === 0 || apply.isPending}
              onClick={() => setConfirmCard(card)}
              aria-label={`「${card.name}」をプレミアムスリーブに入れる`}
              className="block text-left disabled:opacity-60"
            >
              <CardTile fighter={card} />
            </button>
          ))}
        </div>
      )}
      {targets.length > 60 && (
        <p className="font-dot mt-2 text-center text-[12px] font-bold text-[#6b4d12]" style={{ textShadow: "0 1px 0 rgba(255,255,255,0.85)" }}>検索で絞ってね（{targets.length}枚中60枚表示）</p>
      )}
      {premiumCards.length > 0 && (
        <>
          <h3 data-nda-premium="1" className="font-dot mt-6 text-[16px] font-black text-[#5a3d05]" style={{ textShadow: "0 1.5px 0 #fff, 0 0 12px rgba(255,233,168,0.9)" }}>プレミアムカード（{premiumCards.length}枚）</h3>
          <div data-nda-premium="1" className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-6">
            {premiumCards.map((card) => (
              <div key={card.id}>
                <CardTile fighter={card} />
                <button type="button" onClick={() => togglePremium(card.name)} aria-label={`「${card.name}」のプレミアムを${premiumOff.includes(card.name) ? "オン" : "オフ"}にする`} aria-pressed={!premiumOff.includes(card.name)} className="font-dot mt-1 w-full rounded-full py-1.5 text-[12px] font-black text-white" style={{ background: premiumOff.includes(card.name) ? "linear-gradient(180deg,#9ca3af,#6b7280)" : "linear-gradient(180deg,#f4c92f,#d97706)", border: "1.5px solid #8a5a00", boxShadow: "0 2px 0 #8a5a00", textShadow: "0 1px 0 rgba(0,0,0,0.4)" }}>
                  プレミアム {premiumOff.includes(card.name) ? "OFF" : "ON"}
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      {useKind && (
        <div className="nda-shop-use-picker fixed inset-0 z-[60] overflow-y-auto p-3" style={{ background: "linear-gradient(180deg,#fff8e6,#ffe9c9)", paddingTop: "calc(var(--shell-top, 0px) + 108px)", overscrollBehavior: "none" }} role="dialog" aria-modal="true" aria-label="使うカードを選ぶ">{/* nda-shop-picker-ceiling-v1: 天井を下げて「使うカードを選んでね」が上部UIの下に見える */}
          <div className="mx-auto max-w-[760px]">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-dot text-[18px] font-black text-[#5a3d05]">使うカードを選んでね</h3>
              <button type="button" onClick={() => setUseKind(null)} aria-label="閉じる" className="font-dot rounded-full px-4 py-2 text-[14px] font-black text-white" style={{ background: "linear-gradient(180deg,#ff8a7a,#d92b2b)", border: "1.5px solid #8a1408", boxShadow: "0 3px 0 #8a1408" }}>閉じる</button>
            </div>
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="カード名で検索" aria-label="カード名で検索" autoComplete="off" className="font-dot mt-3 w-full rounded-[10px] px-3 py-2 text-[14px] font-bold text-[#3a2c08]" style={{ background: "#fffdf2", border: "2px solid #b98d2f" }} />
            <div className="mt-3 grid grid-cols-3 gap-2.5 pb-8 sm:grid-cols-4 lg:grid-cols-6">
              {cards.filter((c) => c.classId !== "item" && (search.trim() === "" || c.name.includes(search.trim())) && (useKind === "sleeve" ? !c.premium : useKind === "heart" || useKind === "star" || useKind === "sound" ? c.effectSleeve !== useKind : useKind === "reset" ? ((c.atkBoost ?? 0) + (c.defBoost ?? 0) + (c.spdBoost ?? 0)) > 0 : useKind === "eirei" || useKind === "crystal" ? getCardLevel(c.id).lv < 100 : ((c.atkBoost ?? 0) + (c.defBoost ?? 0) + (c.spdBoost ?? 0)) < 10)).slice(0, 120).map((card) => (
                <button key={card.id} type="button" className="block text-left" aria-label={`「${card.name}」に使う`}
                  onClick={() => { setUseKind(null); if (useKind === "sleeve") setConfirmCard(card); else if (useKind === "heart" || useKind === "star" || useKind === "sound") setConfirmEffect({ card, kind: useKind }); else if (useKind === "atk") { setFruitCount(1); setConfirmFruitCard(card); } else if (useKind === "reset") setConfirmResetCard(card); else if (useKind === "def") { setFruitCount(1); setConfirmDefCard(card); } else if (useKind === "eirei") setConfirmEireiCard(card); else if (useKind === "crystal") setConfirmCrystalCard(card); else { setFruitCount(1); setConfirmSpdCard(card); } }}>
                  <CardTile fighter={card} />
                  <p className="font-dot mt-0.5 text-center text-[11px] font-black text-[#8c3a08]">{useKind === "heart" || useKind === "star" || useKind === "sound" ? (card.effectSleeve ? `${card.effectSleeve === "heart" ? "ハート" : card.effectSleeve === "star" ? "スター" : "サウンド"}装着中（付け替え）` : "未装着") : useKind === "eirei" || useKind === "crystal" ? `Lv${getCardLevel(card.id).lv}` : `強化 +${(card.atkBoost ?? 0) + (card.defBoost ?? 0) + (card.spdBoost ?? 0)}/10`}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {confirmEffect && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ background: "rgba(58,38,4,0.62)" }}
          role="dialog" aria-modal="true" aria-label="エフェクトスリーブ装着の確認" onClick={() => setConfirmEffect(null)}>
          <div className="w-full max-w-[320px] rounded-[16px] p-4 text-center"
            style={{ background: confirmEffect.kind === "heart" ? "linear-gradient(180deg,#fffdf2,#ffe1ee)" : confirmEffect.kind === "star" ? "linear-gradient(180deg,#fffdf2,#fff3b0)" : "linear-gradient(180deg,#fffdf2,#f3e8ff)", border: "2px solid #b98d2f", boxShadow: "0 5px 0 #6e4f08" }}
            onClick={(e) => e.stopPropagation()}>
            <div className="mx-auto w-[150px]"><CardTile fighter={{ ...confirmEffect.card, effectSleeve: confirmEffect.kind }} /></div>
            <p className="font-dot mt-3 text-[15px] font-black text-[#5a3d05]">「{confirmEffect.card.name}」に{confirmEffect.kind === "heart" ? "ハート" : confirmEffect.kind === "star" ? "スター" : "サウンド"}エフェクトスリーブを装着する？</p>
            <p className="mt-1 text-[12px] font-bold text-[#6b4d12]">スリーブ1枚を使う。{confirmEffect.card.effectSleeve ? "今のスリーブと付け替えになるよ。" : "カード表示とバトルで演出が出るよ。"}</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button type="button" onClick={() => setConfirmEffect(null)} className="font-dot rounded-[10px] py-2.5 text-[14px] font-black text-[#5a3d05]"
                style={{ background: "linear-gradient(180deg,#fffdf2,#ffe9a8)", border: "1.5px solid #b98d2f", boxShadow: "0 3px 0 #6e4f08" }}>やめる</button>
              <button type="button" disabled={applyEffectSleeve.isPending}
                onClick={() => applyEffectSleeve.mutate({ cardId: confirmEffect.card.id, kind: confirmEffect.kind })}
                aria-label={`「${confirmEffect.card.name}」にエフェクトスリーブを装着する`}
                className="font-dot rounded-[10px] py-2.5 text-[14px] font-black text-white disabled:opacity-50"
                style={{ background: confirmEffect.kind === "heart" ? "linear-gradient(180deg,#ff8fb3,#ff4d7e 55%,#c2184f)" : confirmEffect.kind === "star" ? "linear-gradient(180deg,#ffe27a,#f4c92f 55%,#c98f00)" : "linear-gradient(180deg,#c084fc,#9333ea 55%,#6b21a8)", border: "1.5px solid #8a5a00", boxShadow: "0 3px 0 #8a5a00", textShadow: "0 1px 0 rgba(0,0,0,0.4)" }}>
                {applyEffectSleeve.isPending ? "装着中…" : "装着！"}
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmFruitCard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ background: "rgba(58,38,4,0.62)" }}
          role="dialog" aria-modal="true" aria-label="パワーベリーの確認" onClick={() => setConfirmFruitCard(null)}>
          <div className="w-full max-w-[320px] rounded-[16px] p-4 text-center"
            style={{ background: "linear-gradient(180deg,#fffdf2,#ffe3d6)", border: "2px solid #b98d2f", boxShadow: "0 5px 0 #6e4f08" }}
            onClick={(e) => e.stopPropagation()}>
            <img src={chikaraNoMiArt} alt="" className="mx-auto h-[140px] w-[140px] object-contain" draggable={false} />
            <p className="font-dot mt-3 text-[15px] font-black text-[#5a3d05]">「{confirmFruitCard.name}」にパワーベリーを使う？</p>
            {fruitQty(confirmFruitCard, fruits, "こうげき")}
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button type="button" onClick={() => setConfirmFruitCard(null)}
                className="font-dot rounded-[10px] py-2.5 text-[14px] font-black text-[#5a3d05]"
                style={{ background: "linear-gradient(180deg,#fffdf2,#ffe9a8)", border: "1.5px solid #b98d2f", boxShadow: "0 3px 0 #6e4f08" }}>やめる</button>
              <button type="button" disabled={applyFruit.isPending} onClick={() => applyFruit.mutate({ cardId: confirmFruitCard.id, count: fruitUseCount(confirmFruitCard, fruits) })}
                aria-label={`「${confirmFruitCard.name}」にパワーベリーを使う`}
                className="font-dot rounded-[10px] py-2.5 text-[14px] font-black text-white disabled:opacity-50"
                style={{ background: "linear-gradient(180deg,#ffb26b,#f4532a 55%,#c22e0c)", border: "1.5px solid #8a2a08", boxShadow: "0 3px 0 #8a2a08" }}>
                {applyFruit.isPending ? "使ってる…" : "使う！"}
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmResetCard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ background: "rgba(58,38,4,0.62)" }}
          role="dialog" aria-modal="true" aria-label="マッサラサラダの確認" onClick={() => setConfirmResetCard(null)}>
          <div className="w-full max-w-[320px] rounded-[16px] p-4 text-center"
            style={{ background: "linear-gradient(180deg,#fffdf2,#dff3ff)", border: "2px solid #b98d2f", boxShadow: "0 5px 0 #6e4f08" }}
            onClick={(e) => e.stopPropagation()}>
            <img src={resetNoMiArt} alt="" className="mx-auto h-[140px] w-[140px] object-contain" draggable={false} />
            <p className="font-dot mt-3 text-[15px] font-black text-[#5a3d05]">「{confirmResetCard.name}」にマッサラサラダを使う？</p>
            <p className="mt-1 text-[12px] font-bold text-[#6b4d12]">強化分が全部元に戻り、アイコンと数の表示もなくなる。</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button type="button" onClick={() => setConfirmResetCard(null)} className="font-dot rounded-[10px] py-2.5 text-[14px] font-black text-[#5a3d05]"
                style={{ background: "linear-gradient(180deg,#fffdf2,#ffe9a8)", border: "1.5px solid #b98d2f", boxShadow: "0 3px 0 #6e4f08" }}>やめる</button>
              <button type="button" disabled={applyResetFruit.isPending} onClick={() => applyResetFruit.mutate(confirmResetCard.id)}
                aria-label={`「${confirmResetCard.name}」にマッサラサラダを使う`}
                className="font-dot rounded-[10px] py-2.5 text-[14px] font-black text-white disabled:opacity-50"
                style={{ background: "linear-gradient(180deg,#7dd3fc,#0284c7 55%,#075985)", border: "1.5px solid #0c4a6e", boxShadow: "0 3px 0 #0c4a6e" }}>
                {applyResetFruit.isPending ? "使ってる…" : "使う！"}
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmDefCard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ background: "rgba(58,38,4,0.62)" }}
          role="dialog" aria-modal="true" aria-label="カチコチメロンの確認" onClick={() => setConfirmDefCard(null)}>
          <div className="w-full max-w-[320px] rounded-[16px] p-4 text-center"
            style={{ background: "linear-gradient(180deg,#fffdf2,#dcfce7)", border: "2px solid #b98d2f", boxShadow: "0 5px 0 #6e4f08" }}
            onClick={(e) => e.stopPropagation()}>
            <img src={kachikochiMelonArt} alt="" className="mx-auto h-[140px] w-[140px] object-contain" draggable={false} />
            <p className="font-dot mt-3 text-[15px] font-black text-[#5a3d05]">「{confirmDefCard.name}」にカチコチメロンを使う？</p>
            {fruitQty(confirmDefCard, defFruits, "ぼうぎょ")}
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button type="button" onClick={() => setConfirmDefCard(null)} className="font-dot rounded-[10px] py-2.5 text-[14px] font-black text-[#5a3d05]"
                style={{ background: "linear-gradient(180deg,#fffdf2,#ffe9a8)", border: "1.5px solid #b98d2f", boxShadow: "0 3px 0 #6e4f08" }}>やめる</button>
              <button type="button" disabled={applyDefFruit.isPending} onClick={() => applyDefFruit.mutate({ cardId: confirmDefCard.id, count: fruitUseCount(confirmDefCard, defFruits) })}
                aria-label={`「${confirmDefCard.name}」にカチコチメロンを使う`}
                className="font-dot rounded-[10px] py-2.5 text-[14px] font-black text-white disabled:opacity-50"
                style={{ background: "linear-gradient(180deg,#4ade80,#16a34a 55%,#166534)", border: "1.5px solid #14532d", boxShadow: "0 3px 0 #14532d" }}>
                {applyDefFruit.isPending ? "使ってる…" : "使う！"}
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmSpdCard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ background: "rgba(58,38,4,0.62)" }}
          role="dialog" aria-modal="true" aria-label="スピードグレープの確認" onClick={() => setConfirmSpdCard(null)}>
          <div className="w-full max-w-[320px] rounded-[16px] p-4 text-center"
            style={{ background: "linear-gradient(180deg,#fffdf2,#f3e8ff)", border: "2px solid #b98d2f", boxShadow: "0 5px 0 #6e4f08" }}
            onClick={(e) => e.stopPropagation()}>
            <img src={speedGrapeArt} alt="" className="mx-auto h-[140px] w-[140px] object-contain" draggable={false} />
            <p className="font-dot mt-3 text-[15px] font-black text-[#5a3d05]">「{confirmSpdCard.name}」にスピードグレープを使う？</p>
            {fruitQty(confirmSpdCard, spdFruits, "すばやさ")}
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button type="button" onClick={() => setConfirmSpdCard(null)} className="font-dot rounded-[10px] py-2.5 text-[14px] font-black text-[#5a3d05]"
                style={{ background: "linear-gradient(180deg,#fffdf2,#ffe9a8)", border: "1.5px solid #b98d2f", boxShadow: "0 3px 0 #6e4f08" }}>やめる</button>
              <button type="button" disabled={applySpdFruit.isPending} onClick={() => applySpdFruit.mutate({ cardId: confirmSpdCard.id, count: fruitUseCount(confirmSpdCard, spdFruits) })}
                aria-label={`「${confirmSpdCard.name}」にスピードグレープを使う`}
                className="font-dot rounded-[10px] py-2.5 text-[14px] font-black text-white disabled:opacity-50"
                style={{ background: "linear-gradient(180deg,#c084fc,#9333ea 55%,#6b21a8)", border: "1.5px solid #581c87", boxShadow: "0 3px 0 #581c87" }}>
                {applySpdFruit.isPending ? "使ってる…" : "使う！"}
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmEireiCard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ background: "rgba(58,38,4,0.62)" }}
          role="dialog" aria-modal="true" aria-label="英霊のしずくの確認" onClick={() => setConfirmEireiCard(null)}>
          <div className="w-full max-w-[320px] rounded-[16px] p-4 text-center"
            style={{ background: "linear-gradient(180deg,#fffdf2,#ffedb8)", border: "2px solid #b98d2f", boxShadow: "0 5px 0 #6e4f08" }}
            onClick={(e) => e.stopPropagation()}>
            <img src={eireiShizukuArt} alt="" className="mx-auto h-[140px] w-[140px] object-contain" draggable={false} />
            <p className="font-dot mt-3 text-[15px] font-black text-[#5a3d05]">「{confirmEireiCard.name}」に英霊のしずくを使う？</p>
            <p className="mt-1 text-[12px] font-bold text-[#6b4d12]">EXP+4,500。今Lv{getCardLevel(confirmEireiCard.id).lv}、Lv1ならLv25ぐらいまで育つよ。</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button type="button" onClick={() => setConfirmEireiCard(null)} className="font-dot rounded-[10px] py-2.5 text-[14px] font-black text-[#5a3d05]"
                style={{ background: "linear-gradient(180deg,#fffdf2,#ffe9a8)", border: "1.5px solid #b98d2f", boxShadow: "0 3px 0 #6e4f08" }}>やめる</button>
              <button type="button" disabled={applyEireiDrop.isPending} onClick={() => applyEireiDrop.mutate(confirmEireiCard.id)}
                aria-label={`「${confirmEireiCard.name}」に英霊のしずくを使う`}
                className="font-dot rounded-[10px] py-2.5 text-[14px] font-black disabled:opacity-50"
                style={{ background: "linear-gradient(180deg,#ffe27a,#f4c92f 55%,#c98f00)", color: "#5a3a00", border: "1.5px solid #8a5a00", boxShadow: "0 3px 0 #8a5a00" }}>
                {applyEireiDrop.isPending ? "使ってる…" : "使う！"}
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmCrystalCard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4" style={{ background: "rgba(58,38,4,0.62)" }}
          role="dialog" aria-modal="true" aria-label="虹色の大結晶の確認" onClick={() => setConfirmCrystalCard(null)}>
          <div className="w-full max-w-[320px] rounded-[16px] p-4 text-center"
            style={{ background: "linear-gradient(180deg,#fffdf2,#f3e8ff)", border: "2px solid #b98d2f", boxShadow: "0 5px 0 #6e4f08" }}
            onClick={(e) => e.stopPropagation()}>
            <img src={rainbowCrystalArt} alt="" className="mx-auto h-[140px] w-[140px] object-contain" draggable={false} />
            <p className="font-dot mt-3 text-[15px] font-black text-[#5a3d05]">「{confirmCrystalCard.name}」に虹色の大結晶を使う？</p>
            <p className="mt-1 text-[12px] font-bold text-[#6b4d12]">今Lv{getCardLevel(confirmCrystalCard.id).lv} → 一気にLv100になるよ。</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button type="button" onClick={() => setConfirmCrystalCard(null)} className="font-dot rounded-[10px] py-2.5 text-[14px] font-black text-[#5a3d05]"
                style={{ background: "linear-gradient(180deg,#fffdf2,#ffe9a8)", border: "1.5px solid #b98d2f", boxShadow: "0 3px 0 #6e4f08" }}>やめる</button>
              <button type="button" disabled={applyRainbowCrystal.isPending} onClick={() => applyRainbowCrystal.mutate(confirmCrystalCard.id)}
                aria-label={`「${confirmCrystalCard.name}」に虹色の大結晶を使う`}
                className="font-dot rounded-[10px] py-2.5 text-[14px] font-black text-white disabled:opacity-50"
                style={{ background: "linear-gradient(180deg,#c084fc,#9333ea 55%,#6b21a8)", border: "1.5px solid #581c87", boxShadow: "0 3px 0 #581c87" }}>
                {applyRainbowCrystal.isPending ? "使ってる…" : "使う！"}
              </button>
            </div>
          </div>
        </div>
      )}

      {buyCelebrate && (
        <div className="nda-shop-buy-celebrate fixed inset-0 z-[70] flex items-center justify-center px-4" role="dialog" aria-modal="true" aria-label={`${buyCelebrate.name}を買った`} onClick={() => setBuyCelebrate(null)}>
          <div aria-hidden="true" className="nda-shop-buy-rays" />
          <div aria-hidden="true" className="nda-shop-buy-confetti">{Array.from({ length: 36 }).map((_, i) => <span key={i} style={{ ["--i" as string]: i }} />)}</div>
          <div className="nda-shop-buy-card relative w-full max-w-[340px] text-center" onClick={(e) => e.stopPropagation()}>
            <p className="nda-shop-buy-title font-dot">購入！</p>
            {buyCelebrate.icon && <img src={buyCelebrate.icon} alt="" draggable={false} className="nda-shop-buy-icon mx-auto object-contain" />}
            <p className="font-dot mt-2 text-[20px] font-black text-[#4a2c00]" style={{ textShadow: "1.5px 1.5px 0 #fff" }}>{buyCelebrate.name} ×{buyCelebrate.count}{buyCelebrate.unit}</p>
            <p className="font-dot mt-1 text-[13px] font-black text-[#7a5200]">カバンから使えるよ</p>
            <button type="button" onClick={() => setBuyCelebrate(null)} className="nda-shop-buy-btn font-dot mt-4 px-8 py-2.5 text-[16px] font-black">やった！</button>
          </div>
        </div>
      )}
      {fruitCelebrate && (
        <div className="fixed inset-0 z-[70] flex flex-col items-center justify-center overflow-hidden px-4"
          role="dialog" aria-modal="true" aria-label={fruitCelebrate.title} onClick={() => setFruitCelebrate(null)}
          style={{ background: `radial-gradient(ellipse at 50% 42%, ${fruitCelebrate.color}66 0%, rgba(10,8,20,0.88) 68%)` }}>
          <span aria-hidden="true" className="premium-celebrate-rays" />
          <span aria-hidden="true" className="premium-celebrate-flash" />
          {Array.from({ length: 36 }).map((_, i) => (
            <span key={i} aria-hidden="true" className="nda-win-confetti-v1 absolute top-0"
              style={{ left: `${(i * 37) % 100}%`, width: 6 + (i % 3) * 2, height: 9 + (i % 4) * 2,
                background: ["#f4c92f", fruitCelebrate.color, "#38bdf8", "#3ecf5a", "#f06292", "#fff"][i % 6],
                ["--sway" as string]: `${((i * 53) % 60) - 30}px`,
                animation: `reveal-confetti-fall ${1.6 + (i % 5) * 0.3}s ease-in ${(i % 9) * 0.12}s infinite` }} />
          ))}
          {fruitCelebrate.card && (
            <div className="relative" style={{ width: "min(92vw,520px,calc(var(--app-h, 100dvh) * 0.54))", animation: fruitCelebrate.mogumogu ? "nda-mogu-card 2.6s ease-in-out both" : "win-panel-in 0.55s cubic-bezier(0.2,1.6,0.4,1) both", filter: `drop-shadow(0 0 34px ${fruitCelebrate.color})` }}>
              <CardView fighter={fruitCelebrate.card} />
              {(fruitCelebrate.title.includes("Lv") || fruitCelebrate.title.includes("レベルアップ")) && (
                <span aria-label="レベルアップ" className="font-dot pointer-events-none absolute left-1/2 z-30 whitespace-nowrap" style={{ top: -18, transform: "translateX(-50%)", fontSize: "clamp(22px,6vw,34px)", letterSpacing: "0.16em", lineHeight: 1, padding: "8px 16px", borderRadius: 8, color: "#3a2400", background: "linear-gradient(180deg,#fff3a6,#ffd94d 55%,#f59e0b)", border: "3px solid #0b0f22", boxShadow: "4px 4px 0 rgba(0,0,0,.55), inset 0 3px 0 rgba(255,255,255,.8)", textShadow: "2px 2px 0 rgba(255,255,255,.65)", animation: "nda-levelup-bunibuni .72s ease-in-out 3" }}>LEVEL UP!</span>
              )}
              {fruitCelebrate.mogumogu && fruitCelebrate.icon && (
                <>
                  {/* nda-fruit-eat-v1: 「もぐもぐ」文字は出さず、果物が
                      一口ずつ欠けていく食べてる感の演出 */}
                  <img src={fruitCelebrate.icon} alt="" aria-hidden="true" draggable={false} className="nda-fruit-eat-icon pointer-events-none absolute z-20"
                    style={{ width: "42%", right: "-4%", top: "2%", filter: "drop-shadow(0 8px 10px rgba(0,0,0,0.45))" }} />
                  {Array.from({ length: 14 }).map((_, i) => (
                    <span key={`crumb-${i}`} aria-hidden="true" className="nda-fruit-crumb pointer-events-none absolute z-20"
                      style={{ right: `${6 + (i * 29) % 30}%`, top: `${16 + (i % 4) * 7}%`, width: 4 + (i % 3) * 2, height: 4 + (i % 3) * 2, background: [fruitCelebrate.color, "#ffe9a8", "#fff"][i % 3], ["--crumb-x" as string]: `${((i * 41) % 70) - 35}px`, animationDelay: `${0.55 + (i % 5) * 0.42}s` }} />
                  ))}
                </>
              )}
              {fruitCelebrate.mogumogu && Array.from({ length: 10 }).map((_, i) => (
                <span key={`h${i}`} aria-hidden="true" className="pointer-events-none absolute z-20"
                  style={{ left: `${8 + (i * 37) % 84}%`, bottom: "12%", width: 10, height: 10, background: i % 2 ? "#f06292" : "#f4c92f", clipPath: "polygon(50% 0%, 62% 38%, 100% 50%, 62% 62%, 50% 100%, 38% 62%, 0% 50%, 38% 38%)", opacity: 0, animation: `nda-mogu-spark 1.5s ease-out ${1.5 + (i % 5) * 0.14}s both` }} />
              ))}
            </div>
          )}
          <p className="font-dot relative z-10 mt-4 text-center font-black text-white"
            style={{ fontSize: "clamp(40px,11vw,68px)", lineHeight: 1.05, textShadow: `0 4px 0 ${fruitCelebrate.color}, 0 0 28px ${fruitCelebrate.color}`, animation: fruitCelebrate.mogumogu ? "win-title-pop 0.6s cubic-bezier(0.2,1.6,0.4,1) 1.9s both" : "win-title-pop 0.6s cubic-bezier(0.2,1.6,0.4,1) both" }}>
            {fruitCelebrate.title}
          </p>
          <p className="font-dot relative z-10 mt-2 rounded-full px-5 py-1.5 text-[16px] font-black text-[#2a1c00]"
            style={{ background: "linear-gradient(180deg,#ffe98a,#f4b92f)", border: "2px solid #a87b14", boxShadow: "0 0 24px rgba(244,201,47,0.8)" }}>
            {fruitCelebrate.line}
          </p>
          <p className="relative z-10 mt-4 text-[12px] font-bold text-white/85">タップで閉じる</p>
        </div>
      )}
      {confirmCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center px-4"
          style={{ background: "rgba(58,38,4,0.62)" }}
          role="dialog"
          aria-modal="true"
          aria-label="プレミアム化の確認"
          onClick={() => setConfirmCard(null)}
        >
          <div
            className="w-full max-w-[320px] rounded-[16px] p-4 text-center"
            style={{ background: "radial-gradient(rgba(185,141,47,0.14) 1.5px, transparent 1.7px) 0 0 / 12px 12px, linear-gradient(180deg,#fffdf2,#ffedb8)", border: "2px solid #b98d2f", boxShadow: "0 5px 0 #6e4f08, 0 0 28px rgba(244,201,47,0.55), inset 0 1.5px 0 #fff" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto w-[150px]">
              <CardTile fighter={{ ...confirmCard, premium: true }} />
            </div>
            <p className="font-dot mt-3 text-[15px] font-black text-[#5a3d05]">
              「{confirmCard.name}」をプレミアム化する？
            </p>
            <p className="mt-1 text-[12px] font-bold text-[#6b4d12]">プレミアムスリーブ1枚を使う。元に戻せないよ。</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setConfirmCard(null)}
                className="font-dot rounded-[10px] py-2.5 text-[14px] font-black text-[#5a3d05]"
                style={{ background: "linear-gradient(180deg,#fffdf2,#ffe9a8)", border: "1.5px solid #b98d2f", boxShadow: "0 3px 0 #6e4f08" }}
              >
                やめる
              </button>
              <button
                type="button"
                disabled={apply.isPending}
                onClick={() => apply.mutate(confirmCard.id)}
                aria-label={`「${confirmCard.name}」をプレミアム化する`}
                className="font-dot rounded-[10px] py-2.5 text-[14px] font-black disabled:opacity-50"
                style={{
                  background: "linear-gradient(180deg,#ffe9a8,#f4c92f 55%,#c98f00)",
                  color: "#5a3a00",
                  border: "1.5px solid #8a5a00",
                }}
              >
                {apply.isPending ? "入れてる…" : "入れる！"}
              </button>
            </div>
          </div>
        </div>
      )}
      {celebrateCard && (
        <div className="premium-celebrate fixed inset-0 z-[60] flex flex-col items-center justify-center px-4" role="dialog" aria-modal="true" aria-label="プレミアム化" onClick={() => setCelebrateCard(null)}>
          <span aria-hidden="true" className="premium-celebrate-rays" />
          <span aria-hidden="true" className="premium-celebrate-flash" />
          {Array.from({ length: 18 }).map((_, i) => (
            <span key={i} aria-hidden="true" className="premium-celebrate-spark" style={{ ["--i" as string]: i }} />
          ))}
          <p className="premium-celebrate-title font-dot">プレミアム！</p>
          <div className="premium-celebrate-card relative w-[min(62vw,250px)]">
            <CardTile fighter={celebrateCard} />
            <img src={premiumSleeveArt} alt="" aria-hidden="true" draggable={false} className="premium-celebrate-sleeve" />
          </div>
          <p className="premium-celebrate-name font-dot">「{celebrateCard.name}」</p>
          <p className="premium-celebrate-tap font-dot">タップして閉じる</p>
        </div>
      )}
    </section>
  );
}

function DebugReset() {
  if (!new URLSearchParams(window.location.search).has("debug")) return null; // nda-firstfix-v1 一般非表示
  const [armed, setArmed] = useState(false);
  const [adminPassword, setAdminPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const reset = useMutation({
    mutationFn: async () => {
      // nda-debug-full-reset-v1: ランキングスコア以外を完全消去し、
      // 名前入力・チュートリアル・アプリ化案内からやり直す。
      let onlineToken: string | undefined;
      try {
        onlineToken = window.localStorage.getItem("nda-online-token") ?? undefined;
      } catch { /* storage unavailable */ }
      await api.resetAllData({ ...(onlineToken ? { onlineToken } : {}), adminPassword });

      // 端末内も完全消去。残すのはランキング連携キーと
      // 降臨の全期間ハイスコアだけ。サーバー未接続時は、
      // 初期化済みローカル保存（中身はスコアだけ）も残す。
      const keep = new Map<string, string>();
      try {
        for (const key of ["nda-device-id-v1", "nda-score-best-alltime"]) {
          const value = window.localStorage.getItem(key);
          if (value != null) keep.set(key, value);
        }
        if (!ndaConfig().apiBase) {
          const localStore = window.localStorage.getItem("nda:local-store:v1");
          if (localStore != null) keep.set("nda:local-store:v1", localStore);
        }
        window.localStorage.clear();
        for (const [key, value] of keep) window.localStorage.setItem(key, value);
      } catch { /* storage unavailable */ }
      try { window.sessionStorage.clear(); } catch { /* ignore */ }
      try {
        for (const part of document.cookie.split(";")) {
          const name = part.split("=")[0]?.trim();
          if (!name) continue;
          document.cookie = `${name}=; Max-Age=0; path=/`;
          document.cookie = `${name}=; Max-Age=0; path=${window.location.pathname}`;
        }
      } catch { /* ignore */ }
      try {
        await Promise.race([
          new Promise<void>((resolve) => {
            window.indexedDB.deleteDatabase("nda-paint-v1"); // nda-paint-v1
            const req = window.indexedDB.deleteDatabase("nda-real-art-v2");
            req.onsuccess = () => resolve();
            req.onerror = () => resolve();
            req.onblocked = () => resolve();
          }),
          new Promise<void>((resolve) => window.setTimeout(resolve, 800)),
        ]);
      } catch { /* ignore */ }
      try {
        if (window.caches) {
          const keys = await window.caches.keys();
          await Promise.all(keys.map((key) => window.caches.delete(key)));
        }
      } catch { /* ignore */ }
      try {
        const regs = await navigator.serviceWorker?.getRegistrations();
        await Promise.all((regs ?? []).map((reg) => reg.unregister()));
      } catch { /* ignore */ }

      // タイトルから再起動。名前未設定なので名前入力が出て、
      // チュートリアル記録とアプリ化案内記録も消えている。
      const url = new URL(window.location.href);
      url.search = "";
      url.hash = "";
      url.searchParams.set("reset", String(Date.now()));
      window.location.replace(url.toString());
      return { ok: true as const };
    },
    onError: (e) => {
      setArmed(false);
      setError(e instanceof Error ? e.message : "初期化に失敗しました");
    },
  });

  return (
    <section
      aria-label="デバッグ"
      data-nda="nda-debug-full-reset-v1"
      className="mx-auto mt-10 max-w-sm border border-dashed px-4 py-3"
      style={{ borderColor: "#5b2333", background: "rgba(60,10,24,0.25)" }}
    >
      <p className="font-dot text-[13px] text-[#e08aa0]">デバッグ用</p>
      <p className="mt-1 text-[12px] leading-relaxed text-[#9fb2d8]">
        ランキングスコア以外をすべて消去。名前入力からやり直し。
      </p>
      {error && (
        <p className="mt-2 text-[13px] text-[#ff7b7b]" role="alert">
          {error}
        </p>
      )}
      <input
        type="password"
        value={adminPassword}
        onChange={(e) => setAdminPassword(e.target.value)}
        placeholder="パスワード"
        aria-label="データ完全初期化のパスワード"
        autoComplete="current-password"
        className="mt-3 w-full rounded-lg border px-3 py-2 text-[14px]"
        style={{ borderColor: "#a33", background: "rgba(0,0,0,0.35)", color: "#fff" }}
      />
      <button
        type="button"
        disabled={reset.isPending || !adminPassword}
        onClick={() => {
          if (!armed) {
            setArmed(true);
            return;
          }
          reset.mutate();
        }}
        className="mt-3 w-full font-dot text-[15px]"
        style={{
          minHeight: 40,
          borderRadius: 8,
          border: "1px solid #a33",
          background: armed ? "#a31621" : "rgba(163,22,33,0.18)",
          color: armed ? "#fff" : "#ff9d9d",
        }}
      >
        {reset.isPending
          ? "完全初期化中…"
          : armed
            ? "本当に完全初期化する（もう一度タップ）"
            : "データを完全初期化する"}
      </button>
      {armed && !reset.isPending && (
        <button
          type="button"
          onClick={() => setArmed(false)}
          className="mt-2 w-full text-[13px] text-[#9fb2d8]"
          style={{ minHeight: 32 }}
        >
          やめる
        </button>
      )}
    </section>
  );
}

// 主人公作成（nda-avatar-select-v3, 2027-01-01 未來指示）: 旧画面を潰して0から一新。
// 格ゲー風CHARACTER SELECT: 斜めパネル左右対決・赤/青・名前プレート・ゲーム風ドット。
// 参考: ゲームUIは説明でなく誘導（主役を最大・視線は上→下・今やることは1つ）、
// アバター作成は大きなプレビュー常時表示＋即時反映＋おまかせ、
// モバイルゲームUIは親指圏の主ボタン・48px級タッチ・全状態（選択/押下/無効）を用意。
// タイプA/Bのみ（nda-hero-ab-v5: 表情差分なし・ゆらゆらgif）。保存・旧ID→A/B移行は従来どおり。
const PROFILE_NAME_HEADS = ["ネム", "ホシ", "ツキ", "ソラ", "カゼ", "ユキ", "ハナ", "モリ", "ウミ", "ヒカリ", "ヨル", "アサ", "ルリ", "コハク", "シロ", "クロ"];
const PROFILE_NAME_TAILS = ["ドン", "マル", "スケ", "タロウ", "ヒメ", "ノスケ", "ポン", "リン", "ガラス", "バード", "ウルフ", "キャット", "ドラゴン", "ナイト", "メイジ", "の助"];
function ProfileSetup({
  initialName,
  initialAvatarId,
  editing,
  onDone,
  onCancel,
}: {
  initialName: string;
  initialAvatarId: string | null;
  editing: boolean;
  onDone: () => void;
  onCancel?: () => void;
}) {
  const queryClient = useQueryClient();
  const [name, setName] = useState(initialName);
  const [nameError, setNameError] = useState<string | null>(null);
  const [avatarId, setAvatarId] = useState<"type-a" | "type-b">(
    normalizeAvatarId(initialAvatarId) ?? "type-a",
  );
  const save = useMutation({
    mutationFn: async () =>
      await api.setPlayerProfile({ name: name.trim(), avatarId }),
    onSuccess: (res) => {
      queryClient.setQueryData(["profile"], (old: unknown) =>
        old && typeof old === "object"
          ? { ...(old as Record<string, unknown>), playerName: res.playerName, avatarId: res.avatarId }
          : old,
      );
      void queryClient.invalidateQueries({ queryKey: ["profile"] });
      onDone();
    },
    onError: (e) => {
      const msg = e instanceof Error ? e.message : "";
      const plain =
        msg && msg.length <= 80 && /[ぁ-んァ-ヶ一-龠]/.test(msg) && !/[{}[\]<>]/.test(msg)
          ? msg
          : "通信環境を確認して、もう一度試してください。";
      setNameError(`保存に失敗しました。${plain}`);
    },
  });
  const picked = avatarById(avatarId) ?? AVATARS[0]!;
  const trimmed = name.trim();
  const canDecide = trimmed.length > 0 && !save.isPending;

  function decide() {
    if (!trimmed) {
      setNameError("名前を入力してください");
      document.getElementById("player-name")?.focus();
      return;
    }
    setNameError(null);
    save.mutate();
  }
  function rollName() {
    const head = PROFILE_NAME_HEADS[Math.floor(Math.random() * PROFILE_NAME_HEADS.length)];
    const tail = PROFILE_NAME_TAILS[Math.floor(Math.random() * PROFILE_NAME_TAILS.length)];
    setName((head + tail).slice(0, 12));
    setNameError(null);
  }
  return (
    <div
      className="nda-avatar-v3 fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-label={editing ? "主人公を変更" : "主人公作成"}
      data-selected={avatarId}
    >
      <div className="nda-avatar-v3__bg" aria-hidden="true">
        <span className="nda-avatar-v3__slash nda-avatar-v3__slash--a" />
        <span className="nda-avatar-v3__slash nda-avatar-v3__slash--b" />
        <span className="nda-avatar-v3__bigword font-dot">{editing ? "CHANGE" : "SELECT"}</span>
      </div>
      <header className="nda-avatar-v3__head">
        <p className="nda-avatar-v3__kicker font-dot">-CHARACTER SELECT-</p>
        <h2 className="nda-avatar-v3__title font-dot">{editing ? "主人公変更" : "主人公作成"}</h2>
        {editing && onCancel && (
          <button type="button" onClick={onCancel} aria-label="変更をやめる" className="nda-avatar-v3__close font-dot">✕</button>
        )}
      </header>

      <div className="nda-avatar-v3__versus" role="radiogroup" aria-label="タイプ">
        {AVATARS.map((a) => {
          const selected = avatarId === a.id;
          const isA = a.id === "type-a";
          return (
            <button
              key={a.id}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={`${a.label}を選ぶ`}
              onClick={() => setAvatarId(a.id)}
              className={`nda-avatar-v3__fighter nda-avatar-v3__fighter--${isA ? "a" : "b"}${selected ? " is-selected" : ""}`}
            >
              <span className="nda-avatar-v3__panel" aria-hidden="true">
                <span className="nda-avatar-v3__dots" />
                <span className="nda-avatar-v3__quote font-dot">{isA ? "冒険はここから" : "運命はここから"}</span>
                <img src={a.src} alt="" aria-hidden="true" draggable={false} className="nda-avatar-v3__hero" />
                <span className="nda-avatar-v3__cursor font-dot">{selected ? "▶ SELECT" : ""}</span>
              </span>
              <span className="nda-avatar-v3__plate font-dot">
                <b>{isA ? "TYPE A" : "TYPE B"}</b>
              </span>
            </button>
          );
        })}
      </div>

      <section className="nda-avatar-v3__sheet">
        <div className="nda-avatar-v3__nameplate font-dot" aria-hidden="true">
          <b>{trimmed || "なまえ"}</b><span>{picked.label}</span>
        </div>
        <label htmlFor="player-name" className="nda-avatar-v3__label font-dot">名前</label>
        <div className="nda-avatar-v3__name-row">
          <div className="nda-avatar-v3__name-field">
            <input
              id="player-name"
              {...FIELDS.setPlayerProfile.name}
              autoComplete="off" autoCapitalize="off" autoCorrect="off" spellCheck={false}
              enterKeyHint="done" value={name}
              onChange={(e) => { setName(e.target.value); setNameError(null); }}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.nativeEvent.isComposing) decide(); }}
              placeholder="例：ネムドンの助"
              className="font-dot nda-avatar-v3__name-input"
            />
            <span className="nda-avatar-v3__count">{trimmed.length}/12</span>
          </div>
          <button type="button" onClick={rollName} className="nda-avatar-v3__omakase font-dot" aria-label="名前をおまかせで決める">おまかせ</button>
        </div>
        {nameError && <p className="nda-avatar-v3__error" role="alert">{nameError}</p>}
        <button
          type="button" disabled={!canDecide} onClick={decide}
          className="nda-avatar-v3__decide font-dot"
          aria-label={trimmed ? `${trimmed}、${picked.label}で決定する` : "名前を入力すると決定できる"}
        >
          {save.isPending ? "保存中…" : editing ? "この主人公に変更！" : "この主人公で決定！"}
        </button>
      </section>
    </div>
  );
}

// Title screen: a full-screen dot-art splash over a pixel
// arena, shown when the game opens. The logo's 「ド」 is
// drawn as 「ト」 wearing two miniature cards as its dakuten
// (the user's idea), bobbing in choppy dot steps. A tap
// anywhere starts the game; the splash fades out as it goes.
type TitleHeroCard = { src: string; objectPosition: string; rarity: string };
function TitleScreen({ leaving, onStart, heroCards }: { leaving: boolean; onStart: () => void; heroCards?: TitleHeroCard[] }) {
  // nda-title-hero-frame-spin-v1: 枠付き・10秒ごとにクルッと
  // 一回転して別の所持カードへ。UI（文字・バッジ）はなし。
  const [heroIdx, setHeroIdx] = useState(() =>
    heroCards && heroCards.length ? Math.floor(Math.random() * heroCards.length) : 0,
  );
  const [heroSpinning, setHeroSpinning] = useState(false);
  const heroCount = heroCards?.length ?? 0;
  useEffect(() => {
    if (heroCount < 2) return;
    const timers: number[] = [];
    const iv = window.setInterval(() => {
      setHeroSpinning(true);
      timers.push(window.setTimeout(() => {
        setHeroIdx((cur) => {
          let next = Math.floor(Math.random() * heroCount);
          if (next === cur) next = (next + 1) % heroCount;
          return next;
        });
      }, 400));
      timers.push(window.setTimeout(() => setHeroSpinning(false), 820));
    }, 10000);
    return () => { window.clearInterval(iv); timers.forEach((t) => window.clearTimeout(t)); };
  }, [heroCount]);
  const heroArt = heroCards && heroCards.length ? heroCards[heroIdx % heroCards.length] : null;
  const heroFrameBg = !heroArt ? undefined
    : heroArt.rarity === "lr" ? "linear-gradient(115deg,#9a5cf0,#7cc7ff,#f4f6fb,#ffd7ec,#b18cff,#7cc7ff,#f4f6fb,#ffd7ec)"
    : heroArt.rarity === "legend" ? "linear-gradient(115deg,#8f0020,#e60033,#ff5c7a,#b3001b,#8f0020,#e60033,#ff8fa3)"
    : heroArt.rarity === "ultra" ? "linear-gradient(115deg,#5b21b6,#9a5cf0,#c9a6ff,#7c3aed,#5b21b6,#9a5cf0,#c9a6ff)"
    : heroArt.rarity === "sr" ? "linear-gradient(115deg,#8a5a00,#f4c92f,#fff3b0,#d97706,#8a5a00,#f4c92f,#fff3b0)"
    : heroArt.rarity === "rare" ? "linear-gradient(115deg,#3fa7f5,#9adcff,#3fa7f5,#7ab8f5)"
    : "linear-gradient(115deg,#5a6890,#8d99b8,#5a6890,#8d99b8)";
  // nda-title-smartphone-v3: スマホ版だけ新絵（v3）＋新ロゴ。PC版は従来のまま。
  const [isPhoneTitle, setIsPhoneTitle] = useState(
    () => typeof window !== "undefined" && window.matchMedia("(max-width: 899px)").matches,
  );
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 899px)");
    const onChange = () => setIsPhoneTitle(mq.matches);
    onChange();
    mq.addEventListener?.("change", onChange);
    return () => mq.removeEventListener?.("change", onChange);
  }, []);
  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="タップしてゲームをはじめる"
      className={`${leaving ? "title-screen title-v4 title-screen--leaving" : "title-screen title-v4"}${isPhoneTitle ? " title-screen--phone" : ""}`} // nda-title-v4 完全一新
      onClick={onStart}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onStart();
        }
      }}
    >
      {/* nda-title-v4: 多層ドット背景(生成絵:空/雲/虹→遠景城下町
          →中景アリーナ城→前景石畳・金円ステージ)の上に、中央
          グロー・画面端ビネット・舞うミニカード・光の粒を重ね、
          ロゴ→目的→所持カードのステージ→STARTの順に段階登場。
          演出中もタップ/Enter/Spaceで即開始できる(入力は止めない)。 */}
      <TitleLiveCanvas />{/* nda-title-live-v1 動く雲3層・鳥・光の粒・流れ星 */}
      <div className="tv4-glow" aria-hidden="true" />
      <div className="tv4-vignette" aria-hidden="true" />
      <div className="tv4-flycards" aria-hidden="true">
        <span className="tv4-fly tv4-fly--1" /><span className="tv4-fly tv4-fly--2" />
        <span className="tv4-fly tv4-fly--3" /><span className="tv4-fly tv4-fly--4" />
        <span className="tv4-fly tv4-fly--5" /><span className="tv4-fly tv4-fly--6" />
      </div>
      <div className="title-sparkles" aria-hidden="true">
        {Array.from({ length: 18 }, (_, i) => (
          <span
            key={i}
            className="title-sparkle"
            style={{
              left: `${(i * 41 + 7) % 100}%`,
              top: `${(i * 59 + 5) % 88}%`,
              width: 3 + (i % 3) * 2,
              height: 3 + (i % 3) * 2,
              animationDelay: `${(i % 8) * 0.43}s`,
              animationDuration: `${2.6 + (i % 5) * 0.6}s`,
            }}
          />
        ))}
      </div>
      <div className="title-logo-wrap tv4-logo">
        <img className="title-logo-art" src={titleLogoV3} alt="ネームドットアリーナ" draggable={false} />
        <span className="title-logo-shine" aria-hidden="true" />
      </div>
      {/* nda-purpose-v1: 目的が一目で分かる一言（18言語i18n） */}
      <p className="tv4-purpose font-dot">{t(getLanguage(), "titlePurpose")}</p>
      {/* nda-title-hero-frame-spin-v1: 中央ステージに所持カード。
          UIなし・枠付き、10秒ごとに一回転して別のカードへ。
          初回(所持なし)はミニカードの扇だけを置く。 */}
      <div className="title-hero-card tv4-stage" aria-hidden="true">
        <span className="tv4-rays" />
        <span className="tv4-pedestal" />
        {heroArt ? (
          <div className="title-hero-card-bob">
            <div
              className={`title-hero-card-frame${heroSpinning ? " is-spinning" : ""}`}
              style={{ background: heroFrameBg, backgroundSize: "220% 220%" }}
            >
              <div className="card-frame-marquee pointer-events-none absolute inset-0 rounded-[18px]" style={{ zIndex: 4 }} />
              <span className="nda-title-tekari" aria-hidden="true" />
              <img
                className="title-hero-card-art"
                src={heroArt.src}
                alt=""
                draggable={false}
                style={{ objectPosition: heroArt.objectPosition }}
              />
            </div>
          </div>
        ) : (
          <div className="tv4-fan">
            <span className="tv4-fan-card tv4-fan-card--l" />
            <span className="tv4-fan-card tv4-fan-card--c" />
            <span className="tv4-fan-card tv4-fan-card--r" />
          </div>
        )}
      </div>
      <div className="tv4-start-wrap">
        {/* nda-title-start-only-v1: TAP表示なし。STARTオンリーで1タップ開始 */}
        {/* nda-title-start-dot-v1: 太い丸縁取りは背面レイヤー(data-text)で出す */}
        <span className="tv4-start font-dot"><span className="tv4-start-text" data-text="START">START</span></span>
      </div>
      {/* nda-title-share-v1: 短ラベルだけ。押してもSTARTにならない */}
      <button
        type="button"
        aria-label={t(getLanguage(), "share")}
        onClick={(e) => {
          e.stopPropagation();
          const url = "https://mirain11066-svg.github.io/name-dot-arena/";
          const text = t(getLanguage(), "shareText");
          void (async () => {
            try {
              if (navigator.share) await navigator.share({ title: "ネームドットアリーナ", text, url });
              else await navigator.clipboard.writeText(`${text} ${url}`);
            } catch { /* user cancelled */ }
          })();
        }}
        onKeyDown={(e) => e.stopPropagation()}
        className="tv4-share font-dot"
      >
        {t(getLanguage(), "share")}
      </button>
      <p className="title-credit tv4-credit font-dot">POILAB</p>
    </div>
  );
}

// Fine square pixel dots rising from the bottom at random
// positions — the shared backdrop for summon / cards /
// quests / battle selection screens. Three depth layers
// (tiny far motes, mid dots, rare near sparks), hard
// pixel edges with a one-pixel top light, no blur/glow
// shadows: realistic dot texture that stays light on
// phones (2026-12-12).
function RisingDots() {
  const dots = useMemo(
    () =>
      // Fewer dots on phones (72 vs 150): each dot is its
      // own composited layer, and 190 of them plus a
      // per-dot filter twinkle made the browser version
      // heavy (player report 2026-12-16). The rise itself
      // is transform/opacity only, so it stays cheap.
      Array.from(
        { length: typeof window !== "undefined" && window.innerWidth < 768 ? 72 : 150 },
        (_, i) => {
        const layer = i % 10;
        const size =
          layer < 3 ? 1 + Math.floor(Math.random() * 2)
          : layer < 6 ? 2 + Math.floor(Math.random() * 2)
          : layer < 9 ? 3 + Math.floor(Math.random() * 3)
          : 6 + Math.floor(Math.random() * 3);
        const hue = [48, 190, 320, 140, 265, 200][i % 6];
        const light = layer < 6 ? 72 : layer < 9 ? 80 : 88;
        return {
          left: `${Math.random() * 100}%`,
          width: size,
          height: size,
          background: `linear-gradient(180deg, hsla(${hue},100%,${light + 12}%,0.98) 0 1px, hsla(${hue},95%,${light}%,0.92) 1px)`,
          // Duration rides a custom property (not the
          // inline animationDuration) so theme.css can
          // re-assert it under prefers-reduced-motion,
          // where the global kill rule's !important would
          // otherwise beat the inline style.
          ["--dot-dur" as string]: `${layer < 6 ? 16 + Math.random() * 14 : layer < 9 ? 11 + Math.random() * 9 : 8 + Math.random() * 6}s`,
          animationDelay: `${-Math.random() * 26}s`,
          ["--dot-o" as string]: `${layer < 6 ? 0.3 + Math.random() * 0.35 : layer < 9 ? 0.5 + Math.random() * 0.4 : 0.75 + Math.random() * 0.25}`,
          ["--dot-sway" as string]: `${(Math.random() - 0.5) * (layer < 6 ? 36 : 70)}px`,
          clipPath: layer === 9 && i % 30 === 9
            ? "polygon(42% 0, 58% 0, 58% 42%, 100% 42%, 100% 58%, 58% 58%, 58% 100%, 42% 100%, 42% 58%, 0 58%, 0 42%, 42% 42%)"
            : undefined,
        } as React.CSSProperties;
      }),
    [],
  );
  return (
    <div className="rising-dots" aria-hidden="true">
      {dots.map((style, i) => (
        <span key={i} className="rising-dot" style={style} />
      ))}
    </div>
  );
}

// nda-chunk-recover-v2: バトル chunk 読み込み中。長く止まったら
// タップで最新 build へ読み直せる形にする (失敗画面扱いにして
// 自動更新ガードも止まらないようにする)。
function ChunkLoadingFallback() {
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setStuck(true), 20000);
    return () => window.clearTimeout(t);
  }, []);
  if (!stuck) {
    return <div className="nda-loading-note nda-chunk-loading" style={{ padding: 40, textAlign: "center", fontWeight: 800 }}>読み込み中…少し待ってね</div>;
  }
  return (
    <div className="nda-loading-note nda-load-error" style={{ padding: 40, textAlign: "center", fontWeight: 800 }}>
      <button type="button" onClick={() => { void reloadToLatest(); }} style={{ fontSize: 17, fontWeight: 800, padding: "12px 22px", borderRadius: 999, border: "3px solid #b8860b", background: "#fff8e1", color: "#4a3200", cursor: "pointer" }}>
        読み込みに時間がかかっているよ。タップして読み直す
      </button>
    </div>
  );
}

export function App() {
  const [lang, setLang] = useLanguage(); // nda-i18n-18-v1
  // nda-lang-after-title-v1 (2026-12-29 未來指示): 初回言語選択は
  // ロード完了・タイトル画面表示後に出す。表示中は全面ロックで
  // 言語選択以外押しても反応しない（タイトル開始・BGM開始・
  // 他UI無反応）。決定後だけ通常タイトル操作へ。
  const [langGuide, setLangGuide] = useState(false);
  const langGuideRef = useRef(false);
  langGuideRef.current = langGuide;
  const [langPick, setLangPick] = useState<LangCode>(lang);
  useEffect(() => {
    installAudioUnlock();
    return installUiTapSe(); // nda-ui-tap-se-v1
  }, []);
  // nda-chunk-recover-v1: chunk読み込み失敗からの自動読み直し後は
  // 押していた入口 (バトル/降臨/ストーリー) へそのまま戻す。
  const [tab, setTab] = useState<Tab>(() => {
    const resume = peekChunkResume();
    // nda-chunk-recover-v2: バトル/降臨/ストーリー以外でも、
    // 読み直し前のタブへ戻す。
    const tabs: Tab[] = ["summon", "story", "cards", "collection", "deck", "battle", "shop", "utility", "mission", "friend"];
    if (resume === "score") return "battle";
    return tabs.includes(resume as Tab) ? (resume as Tab) : "summon";
  });
  useEffect(() => { clearChunkResume(); }, []);
  // nda-present-password-v1: プレゼント→あいことば、メール→メール。
  const [otherEntry, setOtherEntry] = useState<{ section: "mail" | "password" | "settings"; nonce: number }>({ section: "settings", nonce: 0 });
  const goOther = (section: "mail" | "password" | "settings") => {
    setOtherEntry({ section, nonce: Date.now() });
    setTab("utility");
  };
  // Every screen starts at its top: without this the page
  // kept the previous screen's scroll offset, so returning
  // to summon (a one-screen layout) landed shifted down.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [tab]);
  // True only while an actual battle is running (BattleView
  // reports it via onBattleActiveChange): the menu BGM plays
  // on the battle tab's mode/deployment screens too and
  // yields only once the fight itself starts.
  const [battleActive, setBattleActive] = useState(false);
  // nda-rank-bgm-bugmintide-v1: ランクマッチ画面・対戦相手待機中は
  // 専用BGM（battle.tsx）が鳴るのでホーム曲を止める。
  const [rankBgmActive, setRankBgmActive] = useState(false);
  // フレンド対戦申し込み (nda-friend-challenge-v1)
  const [friendBattle, setFriendBattle] = useState<{
    targetId?: string; targetName?: string; roomCode?: string; nonce: number;
  } | null>(null);
  const [challengePopup, setChallengePopup] = useState<{
    id: number; fromName: string; roomCode: string;
  } | null>(null);
  const challengeSeenRef = useRef<number | null>(null);
  const battleActiveRef = useRef(false);
  battleActiveRef.current = battleActive;
  useEffect(() => {
    let alive = true;
    const tick = () => {
      if (getNetConsent() !== "yes") return; // nda-net-consent-v1 同意前・拒否時は定期通信しない
      // nda-sp-battle-perf-v4: バトル中は申し込みポップアップを
      // 出さない仕様なので、5秒ごとの通信自体を止める。
      if (battleActiveRef.current) return;
      void api.pollFriendChallenge({ inBattle: battleActiveRef.current })
        .then((res) => {
          if (!alive) return;
          const inc = res.incoming;
          if (inc && !battleActiveRef.current && challengeSeenRef.current !== inc.id) {
            challengeSeenRef.current = inc.id;
            setChallengePopup({ id: inc.id, fromName: inc.fromName, roomCode: inc.roomCode });
          }
        })
        .catch(() => {});
    };
    tick();
    const timer = window.setInterval(tick, 5000);
    return () => { alive = false; window.clearInterval(timer); };
  }, []);
  // 新チュートリアル (nda-tutorial-v2, 2026-12-18): 旧
  // チュートリアルは完全削除。実際のガチャ/バトル画面に
  // ガイドを重ね、対象だけ操作できる。記録はこの端末のみ。
  const [tutorialKind, setTutorialKind] = useState<TutorialKind | null>(null);
  const [tutorialRentals, setTutorialRentals] = useState<Card[]>([]);
  // nda-tutorial-battle-v1: 王国に現れた敵とのバトル。
  // partyは保存デッキ先頭＋レンタル2枚、enemyはスライム。
  const [tutorialParty, setTutorialParty] = useState<{ cardIds: number[]; itemIds: number[] } | null>(null);
  const [tutorialBattle, setTutorialBattle] = useState<{ nonce: number; cardIds: number[]; itemIds: number[] } | null>(null);
  const [tutorialWelcome, setTutorialWelcome] = useState(false);
  // 初回スマホ: チュートリアル前にパフォーマンス案内
  const [perfGuide, setPerfGuide] = useState(false);
  const [perfGuideFps, setPerfGuideFps] = useState<FpsMode>(() => getFpsMode());
  // nda-fps-first-v1 (2026-12-31 未來指示): FPS決めは言語選択の
  // 次に最初に出す。言語決定直後（タイトル滞在中）に出し、
  // 言語選択済みでFPS未決定の端末もタイトルで最初に出す。
  // チュートリアル案内へつなぐのは従来経路のときだけ。
  const perfGuideNextRef = useRef<"title" | "tutorial">("title");
  const perfGuideRef = useRef(false);
  perfGuideRef.current = perfGuide;
  // nda-net-consent-v1: 情報収集条件の厳密読み対策。言語・FPS
  // の次、ゲーム開始前に外部通信の目的・内容を明示して許可／
  // 拒否を選んでもらう。未選択の間は api 側で通信を待たせ、
  // タイトル開始・BGM開始も止める。
  const [consentGuide, setConsentGuide] = useState(false);
  const consentGuideRef = useRef(false);
  consentGuideRef.current = consentGuide;
  const consentNextRef = useRef<"title" | "tutorial">("title");
  const tutorialCheckedRef = useRef(false);
  const startTutorial = async (kind: TutorialKind) => {
    if (kind === "summon") {
      setTutorialRentals([]);
      // nda-first-flow-no-home-v1: 王都の広場のネームドガチャ
      // そのものへ入る。上部・下部UI（ホームの枠）は初回中は
      // 出さないので、ホーム画面を挟んだ見た目にはならない。
      setTab("summon");
    } else if (kind === "deck") {
      // nda-tutorial-conv2-v1: ガチャ会話の次はデッキ編成画面で会話。
      setTutorialRentals([]);
      setTab("deck");
    } else {
      // nda-first-flow-no-home-v1: デッキ編成の次はバトル。
      // 敵はホーム画面ではなく王国の広場の場面（tutorial.tsxの
      // 背景）に現れ、タップでバトルに入る。ホーム（ガチャ画面）
      // へは移らない。kindを先に立てて、パーティ準備の間も
      // 広場の場面と会話が途切れず出るようにする。
      setTutorialKind(kind);
      let deck: { cardIds: number[]; itemIds: number[] } | null = null;
      try {
        const decks = (await api.listDecks({})).decks;
        const latest = decks[decks.length - 1];
        if (latest) deck = { cardIds: latest.cardIds, itemIds: latest.itemIds };
      } catch { /* デッキが読めなくても最初に引いた子で進める */ }
      const party = await buildTutorialParty(cards, deck);
      setTutorialRentals(party.rentals);
      setTutorialParty({ cardIds: party.cardIds, itemIds: party.itemIds });
      setTutorialBattle(null);
      setBattleCardId(null);
      // nda-first-flow-no-home-v1: タブは移さない。広場の場面が
      // 全面を覆い、敵タップでそのままバトル画面へ入る。
    }
    setTutorialKind(kind);
  };
  const [profileEditing, setProfileEditing] = useState(false);
  const [openingProfile, setOpeningProfile] = useState(false); // nda-opening-v1
  const [storySkipAsk, setStorySkipAsk] = useState(false); // nda-fix9-20261231 名前入力後にストーリースキップを聞く
  // マイプロフィール (nda-player-level-v1): 左上からレベル・称号。
  const [myProfileOpen, setMyProfileOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false); // nda-bag-v1
  const [levelUpPop, setLevelUpPop] = useState<number | null>(null);
  const [levelUpLeaving, setLevelUpLeaving] = useState(false); // nda-levelup-autohide-v1
  // いいねチケット通知 (nda-mycolle-like-ticket-v1): 画面上の
  // チケット表示に未受取数を数字で出し、タップで受け取る。
  const [likeTicketMsg, setLikeTicketMsg] = useState<string | null>(null);
  const claimLikeTickets = useMutation({
    mutationFn: () => api.claimMyColleLikeTickets({}),
    onSuccess: (r) => {
      if (r.ticketsGained > 0) {
        flyPonun(
          document.querySelector<HTMLElement>(".topbar-ticket img"),
          document.querySelector<HTMLElement>(".topbar-ticket"),
        );
        setLikeTicketMsg(`いいねチケット +${r.ticketsGained}枚！`);
        window.setTimeout(() => setLikeTicketMsg(null), 3200);
      }
      void queryClient.invalidateQueries({ queryKey: ["profile"] });
      void queryClient.invalidateQueries({ queryKey: ["mycolle"] });
    },
  });
  const seenLevelRef = useRef<number | null>(null);
  const [titleState, setTitleState] = useState<"show" | "leaving" | "gone">(() => (peekChunkResume() ? "gone" : "show")); // nda-chunk-recover-v1 読み直し後はタイトルを挟まない
  useEffect(() => {
    // nda-lang-after-title-v1: 起動画面（ロード）が消えて
    // タイトルが見えてから言語選択を出す。選択済みには出さない。
    if (titleState !== "show" || hasChosenLanguage()) return;
    let timer = 0;
    const iv = window.setInterval(() => {
      const splash = document.getElementById("nda-boot-splash");
      const title = document.querySelector(".title-screen");
      if (!splash && title) {
        window.clearInterval(iv);
        timer = window.setTimeout(() => {
          if (!hasChosenLanguage()) setLangGuide(true);
        }, 450);
      }
    }, 200);
    return () => { window.clearInterval(iv); window.clearTimeout(timer); };
  }, [titleState]);
  useEffect(() => {
    // nda-fps-first-v1: 言語選択済み・FPS未決定なら、タイトルが
    // 見えたら最初にFPS決めを出す（開始タップより先）。
    if (titleState !== "show" || !hasChosenLanguage() || !shouldShowPerfGuide()) return;
    let timer = 0;
    const iv = window.setInterval(() => {
      const splash = document.getElementById("nda-boot-splash");
      const title = document.querySelector(".title-screen");
      if (!splash && title) {
        window.clearInterval(iv);
        timer = window.setTimeout(() => {
          if (shouldShowPerfGuide()) { perfGuideNextRef.current = "title"; setPerfGuide(true); }
        }, 450);
      }
    }, 200);
    return () => { window.clearInterval(iv); window.clearTimeout(timer); };
  }, [titleState]);
  useEffect(() => {
    // nda-net-consent-v1: 言語・FPS選択済みで外部通信の同意が
    // 未選択なら、タイトルが見えたら開始前に同意画面を出す。
    if (titleState !== "show" || !hasChosenLanguage() || shouldShowPerfGuide() || getNetConsent()) return;
    let timer = 0;
    const iv = window.setInterval(() => {
      const splash = document.getElementById("nda-boot-splash");
      const title = document.querySelector(".title-screen");
      if (!splash && title) {
        window.clearInterval(iv);
        timer = window.setTimeout(() => {
          if (!getNetConsent() && !langGuideRef.current && !perfGuideRef.current) setConsentGuide(true);
        }, 450);
      }
    }, 200);
    return () => { window.clearInterval(iv); window.clearTimeout(timer); };
  }, [titleState]);
  const [titleBlackout, setTitleBlackout] = useState(false);
  // nda-title-bgm-first-tap-v1 (2026-12-29 未來指示): ブラウザの
  // 自動再生制限でタイトルBGMはタップ前は鳴らせない。従来は
  // その最初のタップで即ゲーム開始・暗転してしまい、タイトルで
  // 曲が聞こえる間がなかった。最初のタップ／Enter／Spaceは
  // BGM開始だけに使いタイトルに滞在し、次の操作で開始する。
  // 既に音が解錠済み（自動再生できた／言語選択等で操作済み）
  // なら従来どおり1タップで開始する。
  const [, setTitleAudioArmed] = useState(false); // nda-title-start-only-v1 表示判定には使わない
  const titleAudioArmedRef = useRef(false);
  const armTitleAudio = () => {
    if (titleAudioArmedRef.current) return;
    titleAudioArmedRef.current = true;
    setTitleAudioArmed(true);
  };
  useEffect(() => {
    if (titleState !== "show") return;
    // タイトル以外の操作（言語選択・共有ボタン等）や開始キー
    // 以外のキーでも音は解錠されBGMが鳴り出すので、その後の
    // タイトルタップは開始として扱う。タイトル自体の
    // pointerdownではまだ立てない（同じタップのclickで
    // 開始してしまうため。立てるのはclick側）。
    const onPointer = (e: PointerEvent) => {
      if (langGuideRef.current || perfGuideRef.current || consentGuideRef.current) return; // nda-lang-lock-v1 nda-fps-first-v1 nda-net-consent-v1 選択中はBGMも始めない
      const el = e.target instanceof Element ? e.target : null;
      if (!el?.closest(".title-screen") || el.closest(".tv4-share")) armTitleAudio();
    };
    const onKey = (e: KeyboardEvent) => {
      if (langGuideRef.current || perfGuideRef.current || consentGuideRef.current) return; // nda-lang-lock-v1 nda-fps-first-v1 nda-net-consent-v1
      if (e.key !== "Enter" && e.key !== " ") armTitleAudio();
    };
    window.addEventListener("pointerdown", onPointer, { passive: true, capture: true });
    window.addEventListener("keydown", onKey, { capture: true });
    return () => {
      window.removeEventListener("pointerdown", onPointer, { capture: true });
      window.removeEventListener("keydown", onKey, { capture: true });
    };
  }, [titleState]);
  // nda-install-guide-v1: 初回スマホだけ、タイトル後に
  // iPhone/Androidを聞いてアプリ化を案内する。
  const [installGuide, setInstallGuide] = useState(false);
  const installGuideCheckedRef = useRef(false);
  useEffect(() => {
    if (installGuideCheckedRef.current) return;
    if (titleState !== "gone") return;
    installGuideCheckedRef.current = true;
    if (shouldShowInstallGuide()) setInstallGuide(true);
  }, [titleState]);
  const [battleCardId, setBattleCardId] = useState<number | null>(null);
  const [collectionOpen, setCollectionOpen] = useState<{ id: number; nonce: number } | null>(null);
  // nda-mycolle-entry-topright-v1
  const [collectionMyColle, setCollectionMyColle] = useState<{ nonce: number } | null>(null);
  const [collectionPaint, setCollectionPaint] = useState<{ nonce: number } | null>(null); // nda-paint-v1
  const [collectionTrade, setCollectionTrade] = useState<{ nonce: number; listingId?: number } | null>(null); // nda-trade-hub-v1
  const [battleEntry, setBattleEntry] = useState<{ mode: "cpu" | "score" | "cave" | null; nonce: number }>(() => ({ mode: peekChunkResume() === "score" ? "score" : null, nonce: 0 })); // nda-chunk-recover-v1 降臨へ戻す
  // nda-chunk-recover-v2: 読み込み失敗時に戻す入口を常に伝えておく
  // (全タブ。先読み失敗の読み直しでも元の画面へ戻る)。
  useEffect(() => {
    setChunkIntent(tab === "battle" && battleEntry.mode === "score" ? "score" : tab);
  }, [tab, battleEntry]);
  // nda-chunk-recover-v2: 実バトル中だけ自動更新を止めるための印。
  // ナビ不在で判定していた旧ガードが失敗画面でも止まっていた。
  useEffect(() => {
    try { document.body.dataset.ndaBattleActive = battleActive ? "1" : "0"; } catch { /* ignore */ }
  }, [battleActive]);
  // タイトルを抜けたらバトル chunk を裏で先読みする。
  useEffect(() => {
    if (titleState === "gone") preloadBattleChunk();
  }, [titleState]);
  const [battleDeck, setBattleDeck] = useState<{
    cardIds: number[];
    itemIds: number[];
    nonce: number;
  } | null>(null);
  const queryClient = useQueryClient();
  const syncStarted = useRef(false);

  // Fixed characters are NOT auto-registered into the collection
  // (the player asked for an empty, initialized collection): a
  // fixed card joins the collection only when its name is actually
  // summoned, exactly like any other name — generateFromName
  // resolves every fixed name at summon time. Cards already owned
  // are re-synced to the current fixed definitions once on open
  // (for example ヴォルデモート's HP becoming 110), without adding
  // anything new.
  useEffect(() => {
    if (syncStarted.current) return;
    syncStarted.current = true;
    void api
      .ensureFixedCards({})
      .then(() => queryClient.invalidateQueries())
      .catch(() => {});
  }, [queryClient]);

  const profile = useQuery({
    queryKey: ["profile"],
    queryFn: () => api.getProfile({}),
    // 毎日ログインのチケット付与を開いたまま反映する。
    // nda-sp-battle-perf-v4: バトル中は止める（再描画と通信削減）。
    refetchInterval: battleActive ? false : 30000,
  });
  const cardsQuery = useQuery({
    queryKey: ["cards"],
    queryFn: () => api.listCards({}),
  });
  // GitHub Pages with no server: real illustrations are
  // generated in the browser and kept in IndexedDB on this
  // device (real-art.ts). Hydrate them into the card list
  // so collection / deck / battle all wear the finished
  // picture; new generations announce themselves with the
  // nda-art-ready event and fill in everywhere at once.
  const [storedArt, setStoredArt] = useState<Map<string, string>>(new Map());
  useEffect(() => {
    void loadPaintCache(); // nda-paint-v1: 起動時にペイント絵を読み込む
    if (!isHostedBuild()) return;
    let live = true;
    void loadAllStoredArt().then((map) => {
      if (live && map.size) setStoredArt(map);
    });
    const onArtReady = (e: Event) => {
      const detail = (e as CustomEvent<{ name: string; artUrl: string }>).detail;
      if (!detail?.name || !detail.artUrl) return;
      setStoredArt((prev) => {
        const next = new Map(prev);
        next.set(detail.name, detail.artUrl);
        return next;
      });
    };
    window.addEventListener("nda-art-ready", onArtReady);
    return () => {
      live = false;
      window.removeEventListener("nda-art-ready", onArtReady);
    };
  }, []);
  // nda-sp-battle-perf-v4: カード一覧の参照を安定させる。
  // 毎レンダリング新しい配列だとバトル全体が作り直されていた。
  const cards = useMemo(
    () =>
      (cardsQuery.data?.cards ?? []).map((c) =>
        // nda-ceruledge-art-v2: 固定絵があるカードには端末保存の
        // 旧生成絵をartUrlとして被せない (所持ソウブレイズの
        // 肩顔旧絵がIndexedDBから復活するのを防ぐ)。
        !c.artUrl &&
        storedArt.has(c.name) &&
        !ITEM_ART[c.name] &&
        !FULL_CARD_ART[(c.appearance as Appearance).species ?? ""]
          ? { ...c, artUrl: storedArt.get(c.name) ?? null }
          : c,
      ),
    [cardsQuery.data, storedArt],
  );
  // nda-hailink-bgm-bg-v1: 宝箱・ミッション・トレード等、ガチャ以外の
  // 入手や既存所持でもホームBGM・背景「ハイリンク」を解放する。
  useEffect(() => {
    if (cards.some((c) => c.name.replace(/[\u3041-\u3096]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) + 0x60)).includes("ハイリンク"))) {
      unlockWithObtainPopup("homeBgm", "ホームBGM「ハイリンク」", "nda-hailink-bgm-unlocked"); // nda-obtain-popup-v1
      unlockWithObtainPopup("homeBg", "ホーム背景「ハイリンク」", "nda-hailink-bg-unlocked"); // nda-obtain-popup-v1
    }
  }, [cards]);
  // nda-rental-200-v1: チュートリアル終了後にレンタル200枚付与。
  // 既にチュートリアル済みの端末にも一度だけ付与する。所持cardsとは別。
  const [rentalCards, setRentalCards] = useState<Card[]>([]);
  useEffect(() => {
    let live = true;
    const load = () => {
      if (loadTutorialState().welcomed) grantRental200();
      if (!rentalGranted()) return;
      void loadRentalCards().then((r) => { if (live) setRentalCards(r); }).catch(() => {});
    };
    load();
    window.addEventListener("nda-rental-granted", load);
    return () => { live = false; window.removeEventListener("nda-rental-granted", load); };
  }, []);
  // nda-title-hero-frame-spin-v1: タイトル真ん中の所持カード候補。
  // 枠の色用にレアリティも渡す。所持なし（初回）は空＝何もなし。
  const titleHeroCards = useMemo(
    () =>
      cards.flatMap((c) => {
        if (c.classId === "item") return [];
        const species = (c.appearance as Appearance).species ?? "";
        // nda-paint-v1: タイトル絵もペイント適用絵を優先。
        const paint = getPaintArt(c);
        const art = paint
          ? { src: paint, objectPosition: "50% 50%" }
          : FULL_CARD_ART[species] ?? (c.artUrl ? { src: c.artUrl, objectPosition: "50% 50%" } : undefined);
        return art ? [{ src: art.src, objectPosition: art.objectPosition, rarity: c.rarity }] : [];
      }),
    [cards],
  );
  // nda-card-art-preload-v1: 所持カードの絵を、起動直後の表示を
  // 邪魔しないよう少し遅らせて裏で先読みする。順番はコレクション
  // 初期表示（モンスター新着順の先頭ページ）→UR・LR→SPカード→
  // 残りの新着順。上限を付けて通信・メモリを圧迫しない。
  const artWarmKeyRef = useRef("");
  useEffect(() => {
    if (cards.length === 0) return;
    const key = `${cards.length}:${cards[cards.length - 1]?.id ?? 0}:${storedArt.size}`;
    if (artWarmKeyRef.current === key) return;
    artWarmKeyRef.current = key;
    const timer = window.setTimeout(() => {
      const byNew = [...cards].sort((a, b) => b.id - a.id);
      const ordered = [
        ...byNew.filter((c) => c.classId !== "item" && c.rarity !== "legend" && c.rarity !== "lr"),
        ...byNew.filter((c) => c.rarity === "legend" || c.rarity === "lr"),
        ...byNew.filter((c) => c.classId === "item"),
      ];
      const srcs = ordered.map((c) => cardArtSrc(c)).filter(Boolean) as string[];
      // nda-no-lite-mode-v1: 起動直後の裏温めは18枚まで。
      // 所持分90枚のデコード churn が落ちる原因になりやすい。
      preloadCardArts(srcs.slice(0, 18), 2);
    }, 900);
    return () => window.clearTimeout(timer);
  }, [cards, storedArt]);
  // A card whose illustration never finished (summon left
  // mid-generation, an older non-dot picture) must not sit
  // in the collection at 「イラスト生成中…」 forever: queue
  // every such card here, one at a time (the free service
  // allows roughly one new picture per 45s), until each
  // real dot illustration is complete and swapped in.
  const artQueueRef = useRef<Set<number>>(new Set());
  const artQueueRunningRef = useRef(false);
  useEffect(() => {
    const pending = cards.filter(
      (c) => cardNeedsArt(c) && !artQueueRef.current.has(c.id),
    );
    if (pending.length === 0 || artQueueRunningRef.current) return;
    artQueueRunningRef.current = true;
    void (async () => {
      try {
        for (const card of pending) {
          artQueueRef.current.add(card.id);
          try {
            await ensureIllustration(card);
          } catch {
            // Leave it queued-out for this session; opening
            // the card or re-summoning retries, and the
            // next launch queues it again.
          }
          void queryClient.invalidateQueries({ queryKey: ["cards"] });
        }
      } finally {
        artQueueRunningRef.current = false;
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cards]);
  // Unread mail / unclaimed presents badge the その他 tab.
  const mailHubQuery = useQuery({
    queryKey: ["mail-hub"],
    queryFn: () => api.listMail({}),
  });
  const mailBadge = (mailHubQuery.data?.mails ?? []).filter(
    (m) => !m.read || (m.presentCp > 0 && !m.presentClaimed),
  ).length;
  // ミッション受取可能バッジ（nda-mission-v1）
  const missionsQuery = useQuery({
    queryKey: ["missions"],
    queryFn: () => api.listMissions({ tutorialDone: !!loadTutorialState().welcomed }), // nda-nemurin-mission-v1
  });
  const missionBadge = (missionsQuery.data?.missions ?? []).filter((m) => m.claimable).length;
  // フレンド申請通知 (nda-friend-request-popup-v1): アイコンに
  // 赤丸数字、新着は上から承諾ポップアップ。バトル中は止める。
  const friendsQuery = useQuery({
    queryKey: ["friends"],
    queryFn: () => api.listFriends({}),
    refetchInterval: battleActive ? false : 15000,
  });
  const friendRequestBadge = friendsQuery.data?.incoming.length ?? 0;
  const [friendReqPopup, setFriendReqPopup] = useState<{
    userId: string; name: string; avatarId: string | null;
  } | null>(null);
  const friendReqSeenRef = useRef<Set<string>>(new Set());
  useEffect(() => {
    if (battleActive) return;
    const incoming = friendsQuery.data?.incoming ?? [];
    const fresh = incoming.find((f) => !friendReqSeenRef.current.has(f.userId));
    if (fresh) {
      friendReqSeenRef.current.add(fresh.userId);
      setFriendReqPopup({ userId: fresh.userId, name: fresh.name, avatarId: fresh.avatarId });
    }
  }, [friendsQuery.data, battleActive]);
  const respondFriendReq = useMutation({
    mutationFn: (args: { userId: string; accept: boolean }) => api.respondFriend(args),
    onSuccess: (_r, args) => {
      setFriendReqPopup(null);
      void queryClient.invalidateQueries({ queryKey: ["friends"] });
      // nda-friend-formed-popup-v1: 成立ポップアップは下の差分検知で出す（二重表示しない）
    },
    onError: () => setFriendReqPopup(null),
  });
  // フレンド成立ポップアップ (nda-friend-formed-popup-v1,
  // 2026-12-30 未來指示「誰かとフレンドになったらポップアップ
  // 出して」): フレンド一覧の差分で全成立経路を拾う（申請承認・
  // 相手の承認検知・ID/QR申請の相互成立）。既知idは端末に保存し、
  // 初回・既存フレンドでは出さず、同じ成立で二重に出さない。
  // バトル中はキューに溜めて終わってから出す。
  const [friendFormedQueue, setFriendFormedQueue] = useState<{ userId: string; name: string; avatarId: string | null }[]>([]);
  const friendKnownRef = useRef<{ myId: string; ids: Set<string> } | null>(null);
  useEffect(() => {
    const data = friendsQuery.data;
    if (!data?.myId) return;
    const ids = data.friends.map((f) => f.userId);
    if (!friendKnownRef.current || friendKnownRef.current.myId !== data.myId) {
      let stored: { myId: string; ids: string[] } | null = null;
      try { stored = JSON.parse(window.localStorage.getItem("nda-friend-known-v1") || "null"); } catch { stored = null; }
      friendKnownRef.current = {
        myId: data.myId,
        ids: new Set(stored && stored.myId === data.myId ? stored.ids : ids),
      };
    }
    const known = friendKnownRef.current.ids;
    const fresh = data.friends.filter((f) => !known.has(f.userId));
    if (fresh.length) {
      fresh.forEach((f) => known.add(f.userId));
      setFriendFormedQueue((q) => [...q, ...fresh.map((f) => ({ userId: f.userId, name: f.name, avatarId: f.avatarId }))]);
    }
    try {
      window.localStorage.setItem("nda-friend-known-v1", JSON.stringify({ myId: data.myId, ids: [...known] }));
    } catch { /* ignore */ }
  }, [friendsQuery.data]);
  const friendFormedPopup = !battleActive && !friendReqPopup && !challengePopup ? friendFormedQueue[0] ?? null : null;
  useEffect(() => {
    if (!friendFormedPopup) return;
    const t = window.setTimeout(() => {
      setFriendFormedQueue((q) => q.filter((f) => f.userId !== friendFormedPopup.userId));
    }, 3600);
    return () => window.clearTimeout(t);
  }, [friendFormedPopup]);

  // 入手ポップアップ (nda-obtain-popup-v1, 2027-01-01 未來指示):
  // ホーム背景・バトルBGM・ホームBGM・ガチャスキン入手でも
  // 左ポップアップを出す。バトル中はキューに溜めて終わって
  // から1件ずつ（宝箱入手はリザルト後に見える）。
  const [obtainQueue, setObtainQueue] = useState<{ kind: ObtainKind; label: string }[]>([]);
  useEffect(() => {
    const onObtain = (e: Event) => {
      const d = (e as CustomEvent<{ kind: ObtainKind; label: string }>).detail;
      if (!d?.kind || !d?.label) return;
      setObtainQueue((q) => (q.some((x) => x.kind === d.kind && x.label === d.label) ? q : [...q, d]));
    };
    window.addEventListener("nda-obtain-popup", onObtain);
    return () => window.removeEventListener("nda-obtain-popup", onObtain);
  }, []);
  const obtainPopup = !battleActive && !friendReqPopup && !friendFormedPopup && !challengePopup ? obtainQueue[0] ?? null : null;
  useEffect(() => {
    if (!obtainPopup) return;
    const t = window.setTimeout(() => {
      setObtainQueue((q) => q.filter((x) => !(x.kind === obtainPopup.kind && x.label === obtainPopup.label)));
    }, 3600);
    return () => window.clearTimeout(t);
  }, [obtainPopup]);


  // ミステリートレード成立の左ポップアップ (nda-mystery-trade-v1,
  // 2027-01-01 未來指示): 登録同士で勝手に成立したら左に
  // ポップアップ、押すと成立画面へ飛ぶ。バトル中は溜める。
  const [mysteryPopup, setMysteryPopup] = useState<{ listingId: number; cardName: string } | null>(null);
  const mysteryTradeQuery = useQuery({
    queryKey: ["mystery-trade-watch"],
    queryFn: async () => {
      let token = "";
      try { token = window.localStorage.getItem("nda-online-token") || ""; } catch { /* ignore */ }
      if (!token) return null;
      return api.tradeState({ token, name: (profile.data?.playerName || "プレイヤー").slice(0, 16) });
    },
    refetchInterval: 15000,
  });
  useEffect(() => {
    if (battleActive || mysteryPopup || tab === "collection") return;
    const done = (mysteryTradeQuery.data?.listings ?? []).find(
      (l) => l.kind === "mystery" && l.status === "completed" && !l.yourClaimed);
    if (!done) return;
    let seen = new Set<string>();
    try {
      seen = new Set(JSON.parse(
        window.localStorage.getItem("nda-mystery-trade-popup-seen-v1") || "[]") as string[]);
    } catch { /* ignore */ }
    if (seen.has(`l${done.id}`)) return;
    seen.add(`l${done.id}`);
    try {
      window.localStorage.setItem("nda-mystery-trade-popup-seen-v1",
        JSON.stringify([...seen].slice(-200)));
    } catch { /* ignore */ }
    const received = done.mine ? done.fulfillerCard : done.card;
    setMysteryPopup({ listingId: done.id, cardName: received?.name ?? "カード" });
  }, [mysteryTradeQuery.data, battleActive, mysteryPopup, tab]);
  useEffect(() => {
    if (!mysteryPopup) return;
    const timer = window.setTimeout(() => setMysteryPopup(null), 14000);
    return () => window.clearTimeout(timer);
  }, [mysteryPopup]);

  function goDeck() {
    // Deck building has its own dedicated screen now: decks
    // are named and built ahead of time, never by jumping
    // into the battle deployment picker.
    setTab("deck");
  }

  function goBattleDeck(deck: Deck) {
    setBattleCardId(null);
    setBattleDeck({ cardIds: deck.cardIds, itemIds: deck.itemIds, nonce: Date.now() });
    setTab("battle");
  }

  // The bottom nav carries no コレクション tab of its
  // own (the player asked for it to go): the collection
  // lives one tap inside the カード hub, and the card
  // count rides on the カード tab instead.
  // First launch: name first, then avatar. The setup
  // screen appears once the title is tapped away and the
  // profile has no name/avatar yet; afterwards the top
  // bar plate reopens it for changes.
  const playerName = profile.data?.playerName ?? null;
  const playerAvatar = avatarById(profile.data?.avatarId);
  // レベルアップ表示 (nda-player-level-v1): 前回見たレベルより
  // 上がっていたら祝う。初回表示では出さない。
  useEffect(() => {
    const lv = profile.data?.playerLevel;
    if (lv == null) return;
    if (seenLevelRef.current == null) {
      try {
        const saved = Number(window.localStorage.getItem("nda-seen-level-v1"));
        seenLevelRef.current = Number.isFinite(saved) && saved > 0 ? saved : lv;
      } catch { seenLevelRef.current = lv; }
    }
    if (lv > seenLevelRef.current) setLevelUpPop(lv);
    seenLevelRef.current = lv;
    try { window.localStorage.setItem("nda-seen-level-v1", String(lv)); } catch { /* ignore */ }
  }, [profile.data?.playerLevel]);
  // nda-levelup-autohide-v1: 勝手に消える。上へ戻って見切れて消える。
  useEffect(() => {
    if (levelUpPop == null) { setLevelUpLeaving(false); return; }
    setLevelUpLeaving(false);
    const t1 = window.setTimeout(() => setLevelUpLeaving(true), 2600);
    const t2 = window.setTimeout(() => setLevelUpPop(null), 3100);
    return () => { window.clearTimeout(t1); window.clearTimeout(t2); };
  }, [levelUpPop]);
  const needsProfileSetup =
    !!profile.data && (!playerName || !playerAvatar) && titleState === "gone";
  // nda-opening-v1: 初回は強制ストーリー開始（既存プレイヤーは通常通り）
  const openingDoneLocal = (() => { try { const v = JSON.parse(localStorage.getItem("nda-story-v2") || "null"); return !!(v?.openingDone || v?.introDone); } catch { return false; } })();
  const openingEligible = !!profile.data && !openingDoneLocal && (!playerName || (cardsQuery.isSuccess && cards.length === 0 && !loadTutorialState().welcomed));
  // nda-first-flow-no-home-v1: 初回はホーム画面を挟まない。
  // オープニング→ストーリー→チュートリアルが終わる
  // (welcomedが付く)までは、上部UI・下部ナビ・ホーム背景を
  // 同期的に出さない（CSSの後付けで一瞬見えるのを防ぐ）。
  // ガチャ・デッキの実操作画面自体は王国の場面として出す。
  // 既存プレイヤー（welcomed済み）は通常どおりホーム表示。
  const firstFlow = !loadTutorialState().welcomed;
  // 初回でプロフィール読み込み待ちの間、ホームが一瞬見えない
  // よう暗転でつなぐ（タイトル明転後〜ストーリー／会話開始）。
  // nda-firstflow-blackout-watchdog-v1: 通信失敗等でプロフィールが
  // 読めないと暗転が永遠に残り真っ黒で詰む。10秒で暗転を解いて
  // ホーム（再試行できる画面）を見せる。
  const [blackoutExpired, setBlackoutExpired] = useState(false);
  useEffect(() => {
    if (!(firstFlow && titleState === "gone")) { setBlackoutExpired(false); return; }
    const t = window.setTimeout(() => setBlackoutExpired(true), 10000);
    return () => window.clearTimeout(t);
  }, [firstFlow, titleState]);
  const firstFlowBlackout = firstFlow && titleState === "gone" && !openingEligible && !blackoutExpired
    && !tutorialKind && !tutorialWelcome && !perfGuide && !installGuide && !langGuide
    && !profileEditing && !openingProfile && !needsProfileSetup && tab !== "story";
  useEffect(() => {
    if (titleState === "gone" && openingEligible) setTab("story");
  }, [titleState, openingEligible]);
  // First launch only: once the title is gone, the profile
  // is set up and the collection is known to be empty, offer
  // the tutorials. A player who already owns cards is an
  // existing player — mark the welcome seen silently and
  // never interrupt them (replay lives in その他 / 設定).
  useEffect(() => {
    if (tutorialCheckedRef.current) return;
    if (titleState !== "gone" || !profile.data || !cardsQuery.isSuccess) return;
    if (!playerName || !playerAvatar) return;
    tutorialCheckedRef.current = true;
    // nda-rurihime-recovery-v1: START時点でプロフィールがまだ
    // 読めていなかった場合の保険。復旧したらオープニング判定に
    // かかわらずガチャ会話（名前入力の手前）から再開する。
    const recovered = recoverRurihimeTutorial(playerName);
    if (!recovered && (loadTutorialState().welcomed || openingEligible)) return;
    // nda-tutorial-act-v1: 再読み込みで続きから
    const resumeKind = tutorialResumeKind();
    if (resumeKind) { void startTutorial(resumeKind); return; }
    // nda-first-flow-no-home-v1: 王国到着直後（ガチャ会話の
    // 開始前に再読み込み）も、案内やホームを挟まず到着セリフ
    // からそのままガチャチュートリアルへつなげる。
    try {
      if (window.localStorage.getItem(HOME_ARRIVAL_KEY) === "1") {
        void startTutorial("summon");
        return;
      }
    } catch { /* ignore */ }
    // nda-tutorial-existing-v1: カード所持済みの既存
    // プレイヤーにも新チュートリアル案内を1回出す
    // (旧: 所持で自動スキップして二度と出なかった)。
    // nda-perf-guide-v1: スマホ初回はチュートリアル前に
    // パフォーマンス設定（FPS3段階）を選んでもらう。
    if (shouldShowPerfGuide()) { perfGuideNextRef.current = "tutorial"; setPerfGuide(true); }
    else setTutorialWelcome(true);
  }, [titleState, profile.data, cardsQuery.isSuccess, playerName, playerAvatar, cards.length]);
  // Bottom nav (2026-12-17, Rivals order): 降臨 / ガチャ /
  // ソロプレイ / バトル / カード / ショップ / 共有.
  // 降臨 is the スコアアタック (boss) lobby, ソロプレイ lands
  // on CPU deck select, 共有 shares the game itself. フレンド
  // (その他: メール・あいことば・設定) lives at the top of
  // the battle home instead of the nav.
  const shareGame = async () => {
    const url = "https://mirain11066-svg.github.io/name-dot-arena/";
    const text = t(lang, "shareText"); // nda-i18n-major-v2
    try {
      if (navigator.share) await navigator.share({ title: "ネームドットアリーナ", text, url });
      else { await navigator.clipboard.writeText(`${text} ${url}`); setLikeTicketMsg("ゲームのURLをコピーしたよ。友達に送ってね。"); window.setTimeout(() => setLikeTicketMsg(null), 3500); }
    } catch { /* user cancelled */ }
  };
  // nda-bottom-nav-order-v1 (2026-12-29 未來指示「下部UIだが、
  // 左から、ショップ、バトル、ガチャ、カード、共有に」)
  const tabs: { id: string; label: string; icon: string | null; active: boolean; onClick: () => void; badge?: number }[] = [
    { id: "shop", label: t(lang, "shop"), icon: iconShop, active: tab === "shop", onClick: () => setTab("shop") },
    // nda-mode-select-v1: ストーリーは下部ナビに出さない。入口は
    // バトル画面ソロプレイ→モードセレクト最上部のストーリーモードのみ。
    { id: "battle", label: t(lang, "battle"), icon: navBattleIcon, active: tab === "battle" && battleEntry.mode === null, onClick: () => { setBattleEntry({ mode: null, nonce: Date.now() }); setTab("battle"); } },
    { id: "summon", label: t(lang, "gacha"), icon: navSummonIcon, active: tab === "summon", onClick: () => setTab("summon") },
    { id: "cards", label: `${t(lang, "cards")}${cards.length ? ` ${cards.length}` : ""}`, icon: navCardIcon, active: tab === "cards" || tab === "collection" || tab === "deck", onClick: () => setTab("cards") },
    { id: "share", label: t(lang, "share"), icon: iconShare, active: false, onClick: () => void shareGame() },
  ];

  // Non-battle BGM: the player's mp3 everywhere outside an
  // actual battle — including the battle tab's mode and
  // deployment screens. It pauses only while a fight is
  // running (battleActive), when battle.tsx runs the
  // battle BGM.
  const menuBgmRef = useRef<LoopPlayer | null>(null);
  const menuBgmUrlRef = useRef<string>(menuBgmUrl);
  const homeBgmFadeRef = useRef(false);
  // nda-home-bgm-random-v6: ホームBGMは7曲候補。10分間隔で
  // 25%の確率で別の曲にフェードで切り替わる。
  // nda-home-appearance-v1: 設定でホーム背景・ホームBGMを選べる。
  const [homeAppearance, setHomeAppearance] = useState(() => {
    try { return { bg: localStorage.getItem("nda-home-bg-choice") ?? "bright", bgm: localStorage.getItem("nda-home-bgm-choice") ?? "10" }; }
    catch { return { bg: "bright", bgm: "10" }; }
  });
  useEffect(() => {
    const onChange = () => {
      try { setHomeAppearance({ bg: localStorage.getItem("nda-home-bg-choice") ?? "bright", bgm: localStorage.getItem("nda-home-bgm-choice") ?? "10" }); } catch { /* ignore */ }
    };
    window.addEventListener("nda-home-appearance", onChange);
    return () => window.removeEventListener("nda-home-appearance", onChange);
  }, []);
  const [homeBgmUrl, setHomeBgmUrl] = useState<string>(menuBgmUrl);
  // nda-story-bgm-otomusu-v1: ストーリーの森／草原シーンだけ専用BGMに差し替える
  // nda-name-to-fadein-silence-v1: storyBgmUrlの "" は明示的な
  // 無音（名前決定後〜明転前）。null（ホームBGMへ戻す）と区別し、
  // 無音中はホームBGMへ落とさず何も鳴らさない。タイトル滞在中
  // （titleState!=="gone"）は従来どおりタイトルBGMが最優先。
  const [storyBgmUrl, setStoryBgmUrl] = useState<string | null>(null);
  const storyBgmSilence = titleState === "gone" && tab === "story" && storyBgmUrl === "";
  // nda-firstflow-bgm-v1 (2026-12-29 未來指示「初回、タイトル画面
  // タップでBGM消えるように。アバター作成完了で森のBGM流れる
  // ように」): 初回は開始タップ(titleState="leaving")でタイトル
  // BGMを止め、暗転・アバター作成中は無音。アバター作成完了
  // (playerName/playerAvatar入り)でストーリー側が森BGM
  // 「翠の迷い森」を流す。名前決定後〜明転の無音
  // (nda-name-to-fadein-silence-v1)はこれで上書き。
  // 既存プレイヤー(firstFlowでない)は従来どおり。
  const firstFlowSilence = firstFlow && (titleState === "leaving" || (titleState === "gone" && (!playerName || !playerAvatar)));
  const effectiveBgmUrl: string | null = firstFlowSilence ? null : titleState !== "gone" ? titleBgmUrl : storyBgmSilence ? null : tab === "story" && storyBgmUrl ? storyBgmUrl : homeBgmUrl;
  useEffect(() => {
    const candidates = [menuBgmUrl, homeBgm2Url, homeBgm3Url, homeBgm4Url, homeBgm5Url, homeBgm6Url, homeBgm7Url, takadaThemeUrl, inmuKingUrl, hiunCityBgmUrl, homeBgmKingdomUrl, hailinkBgmUrl]; // 11=ハイリンク（SPカード入手で解放、ランダムには入らない） // 10=城下町の早かご（王国通常BGM・最初から選択可） // 7=てーん（高田健志で解放） 8=INMU KING（野獣先輩で解放） 9=ヒウンシティ（SPカード入手で解放、いずれもランダムには入らない）
    if (homeAppearance.bgm !== "random") {
      const idx = Number(homeAppearance.bgm);
      // nda-hiun-city-bgm-v1: 未解放の解放制BGMは設定されていても
      // 流さない（未所持では設定不可。データ消去後の残り設定対策）。
      const unlockKeys: Record<number, string> = { 7: "nda-takada-bgm-unlocked", 8: "nda-yaju-bgm-unlocked", 9: "nda-hiun-city-bgm-unlocked", 11: "nda-hailink-bgm-unlocked" };
      const key = unlockKeys[idx];
      let unlocked = true;
      if (key) { try { unlocked = localStorage.getItem(key) === "1"; } catch { unlocked = false; } }
      if (candidates[idx] && unlocked) setHomeBgmUrl(candidates[idx]);
      else setHomeBgmUrl(menuBgmUrl);
      return;
    }
    const t = window.setInterval(() => {
      if (Math.random() >= 0.25) return;
      setHomeBgmUrl((prev) => {
        const others = candidates.slice(0, 7).filter((u) => u !== prev);
        return others[Math.floor(Math.random() * others.length)] ?? prev;
      });
    }, 10 * 60 * 1000);
    return () => window.clearInterval(t);
  }, [homeAppearance.bgm]);
  // nda-tutorial-gacha-bg-bgm-v1: 王国到着前は無音のまま、到着後に
  // すぐ鳴るようホームBGMを先読み（取得＋デコード）だけしておく。
  // 到着時に初めてfetch/decodeすると数秒遅れて聞こえていた。
  // バトル中はバトルBGMと二重に保持しない。
  useEffect(() => {
    if (battleActive) return;
    try { document.documentElement.dataset.ndaHomeBgmPreload = "v1"; } catch { /* ignore */ }
    void loadAudioBuffer(homeBgmUrl);
    // nda-title-bgm-first-tap-v1: タイトル滞在中はタイトルBGMを
    // 先に取得・デコードしておき、最初のタップで即鳴らす。
    if (titleState !== "gone") void loadAudioBuffer(titleBgmUrl);
    // ガチャ／王国背景も到着前に読み込んでおき、背景なしの
    // 一瞬を作らない（表示は到着後だけ）。
    for (const src of [homeCastleTownBrightBg, castleTownBg]) {
      const img = new Image();
      img.src = src;
    }
  }, [homeBgmUrl, battleActive, titleState]);
  useEffect(() => {
    // nda-title-bgm-first-tap-v1: タイトル滞在中は初回でも
    // タイトルBGMを鳴らす（最初のタップで解錠して滞在、次で開始）。
    // nda-name-to-fadein-silence-v1: 名前決定後〜明転前は無音。
    // 鳴っているタイトルBGMを短くフェードアウトして止め、タップ・
    // フォーカス等の再開イベントでも鳴らさない（リスナーを張らない）。
    // 明転して平原BGMへ切り替わった時点で通常再生に戻る。
    try { document.documentElement.dataset.ndaNameFadeinSilence = storyBgmSilence ? "v1" : ""; document.documentElement.dataset.ndaFirstflowBgm = firstFlowSilence ? "silence" : effectiveBgmUrl ? "playing" : ""; } catch { /* ignore */ }
    if (effectiveBgmUrl === null) {
      menuBgmRef.current?.pause(0.25);
      homeBgmFadeRef.current = false; // 明転後の平原BGMは長いクロスフェードで遅らせない
      return;
    }
    const inBattle = battleActive || (tab === "battle" && rankBgmActive); // nda-ep1-bgm-v1 広場・森・王国BGMはstoryBgmUrlで場面連動
    if (!menuBgmRef.current || menuBgmUrlRef.current !== effectiveBgmUrl) {
      if (menuBgmRef.current) {
        // nda-home-bgm-crossfade-v1: 旧曲は長めにフェードアウト、
        // 新曲は下の start でフェードインして重なる。ただし無音
        // 明け（storyBgmSilenceを抜けた直後で旧曲は停止済み）は
        // 短く止めて、新曲を明転と同時に通常音量で始める。
        const fromSilence = !menuBgmRef.current.wanted && !menuBgmRef.current.playing;
        menuBgmRef.current.pause(fromSilence ? 0.05 : 2.5);
        homeBgmFadeRef.current = !fromSilence;
        const oldUrl = menuBgmUrlRef.current;
        window.setTimeout(() => evictAudioBuffer(oldUrl), 3000);
      }
      menuBgmUrlRef.current = effectiveBgmUrl;
      menuBgmRef.current = new LoopPlayer(effectiveBgmUrl, 0.32, true);
    }
    const player = menuBgmRef.current;
    // WebAudio buffer playback (audio.ts): starts as soon as
    // the browser allows — immediately in the app webview,
    // and in a browser from the first tap (the title tap),
    // which unlocks the shared context and retries every
    // waiting player. The old muted-autoplay-then-unmute
    // element trick was paused by Chrome and the OGG error
    // fallback was undecodable on iOS: the browser silence.
    const start = () => {
      if (inBattle) return;
      // 高田健志's theme owns the speaker while it plays.
      if (isTakadaThemePlaying() || isYajuThemePlaying() || isFutonThemePlaying()) { // nda-futonchan-theme-v1
        player.pause();
        return;
      }
      if (homeBgmFadeRef.current) {
        homeBgmFadeRef.current = false;
        player.play(2.5);
      } else {
        player.play();
      }
    };
    if (inBattle) {
      player.pause();
      // Free the decoded menu buffer while the battle BGM
      // holds its own; it re-decodes on the way back.
      // nda-tutorial-gacha-bg-bgm-v1: ただし王国到着前の無音
      // （openingEligible）では先読み済みバッファを捨てない。
      // 捨てると到着時に再取得・再デコードで鳴り出しが遅れる。
      if (!openingEligible) evictAudioBuffer(menuBgmUrlRef.current);
      return;
    }
    start();
    const events = ["pointerdown", "touchend", "click", "keydown"] as const;
    for (const ev of events) window.addEventListener(ev, start, { passive: true });
    const yieldToTakada = () => player.pause();
    window.addEventListener("nda-takada-theme", yieldToTakada);
    window.addEventListener("nda-takada-ended", start);
    window.addEventListener("nda-yaju-theme", yieldToTakada);
    window.addEventListener("nda-yaju-ended", start);
    window.addEventListener("nda-futon-theme", yieldToTakada); // nda-futonchan-theme-v1
    window.addEventListener("nda-futon-ended", start);
    window.addEventListener("focus", start);
    window.addEventListener("pageshow", start);
    document.addEventListener("visibilitychange", start);
    return () => {
      for (const ev of events) window.removeEventListener(ev, start);
      window.removeEventListener("nda-takada-theme", yieldToTakada);
      window.removeEventListener("nda-takada-ended", start);
      window.removeEventListener("nda-yaju-theme", yieldToTakada);
      window.removeEventListener("nda-yaju-ended", start);
      window.removeEventListener("nda-futon-theme", yieldToTakada); // nda-futonchan-theme-v1
      window.removeEventListener("nda-futon-ended", start);
      window.removeEventListener("focus", start);
      window.removeEventListener("pageshow", start);
      document.removeEventListener("visibilitychange", start);
    };
  }, [tab, battleActive, rankBgmActive, effectiveBgmUrl, openingEligible, titleState, storyBgmSilence, firstFlowSilence]); // nda-firstflow-bgm-v1

  return (
    <div
      className={`relative bg-[var(--bg)] text-[var(--text)] ${tab === "summon" ? "app-root--summon" : "min-h-screen"}`}
      style={{
        ["--rivals-arch" as string]: `url(${rivalsArch})`,
        ["--rivals-oval" as string]: `url(${rivalsOval})`,
        ["--rivals-ribbon" as string]: `url(${rivalsRibbon})`,
        ["--rivals-topplate" as string]: `url(${rivalsTopplate})`,
        ["--rivals-iconbtn" as string]: `url(${rivalsIconbtn})`,
        ["--ui-icon-frame" as string]: `url(${uiIconFrame})`,
        ["--ui-league-frame" as string]: `url(${uiLeagueFrame})`,
        ["--ui-mode-button" as string]: `url(${uiModeButton})`,
        ["--ui-label-monster" as string]: `url(${uiLabelMonster})`,
        ["--ui-label-item" as string]: `url(${uiLabelItem})`,
        ["--ui-label-qr" as string]: `url(${uiLabelQr})`,
        ["--icon-mail" as string]: `url(${iconMail})`,
        ["--icon-sword" as string]: `url(${iconSword})`,
        ["--icon-key" as string]: `url(${iconKey})`,
        ["--icon-crown" as string]: `url(${iconCrown})`,
        ["--icon-story" as string]: `url(${iconStory})`,
        ["--icon-kourin" as string]: `url(${iconKourin})`,
        ["--icon-friend" as string]: `url(${iconFriend})`,
        ["--detail-heading-plate" as string]: `url(${detailHeadingPlate})`,
        ["--detail-panel-frame" as string]: `url(${detailPanelFrame})`,
      }}
    >
      {/* nda-hiun-city-bg-v1: 背景「ヒウンシティ」は解放後だけ。
          未解放で設定が残っていても明るい城下町へ戻す。BGM解放済みの
          既存所持者もそのまま解放扱い（再入手でも解放）。 */}
      {/* nda-tutorial-gacha-bg-bgm-v1: 初回（firstFlow）はホーム枠を
          出さないため全体背景も消していたが、ガチャ舞台内の背景は
          CSS（nda-bg-blend-v1）で消して全体背景1枚に統一済みなので、
          チュートリアルガチャ／デッキだけ背景が何もなくなっていた。
          王国到着後のガチャ・デッキ実操作中は城下町背景を出す。
          到着前（ストーリー／オープニング）とバトル中は出さない。 */}
      {(!firstFlow || ((tutorialKind === "summon" || tutorialKind === "deck") && !battleActive && tab !== "story")) && <div aria-hidden="true" data-nda-tutorial-gacha-bg={firstFlow ? "v1" : undefined} className="castle-town-bg nda-home-bg" style={firstFlow ? { backgroundImage: `url(${homeCastleTownBrightBg})` } : homeAppearance.bg === "none" ? { backgroundImage: "linear-gradient(180deg,#fff6dd,#f3e2b8 55%,#e6cf9a)" } : { backgroundImage: `url(${homeAppearance.bg === "hailink" && (() => { try { return localStorage.getItem("nda-hailink-bg-unlocked") === "1" || localStorage.getItem("nda-hailink-bgm-unlocked") === "1"; } catch { return false; } })() ? hailinkBgArt : homeAppearance.bg === "moonlight" ? moonlightHillBg : homeAppearance.bg === "castle" ? castleTownBg : homeAppearance.bg === "hiun" && (() => { try { return localStorage.getItem("nda-hiun-city-bg-unlocked") === "1" || localStorage.getItem("nda-hiun-city-bgm-unlocked") === "1"; } catch { return false; } })() ? hiunCityBgArt : homeCastleTownBrightBg})` }} />}
      {!firstFlow && <RisingDots />}
      <SafeAreaTopScrim backgroundColor="var(--bg)" />
      {!battleActive && tab !== "story" && !firstFlow && ( /* nda-story-no-topbar-v1 ストーリー中はいつもの上部UIなし。戻ると復活。nda-first-flow-no-home-v1 初回チュートリアル中もホームの枠を出さない */
      <header
        className="topbar relative z-20 overflow-hidden"
        aria-label={`ジュエル ${profile.data?.coins ?? 0}、カード ${cards.length}枚、ガチャチケット ${profile.data?.summonEnergy ?? 100}枚`}
      >
        <div className="relative mx-auto flex max-w-3xl items-stretch gap-1.5 px-2 py-1.5 lg:max-w-5xl">
          {/* Player identity: avatar + name, tucked at the
              top-left of the bar; tapping reopens the
              name/avatar setup to change either. */}
          <button
            type="button"
            onClick={() => (playerName ? setMyProfileOpen(true) : setProfileEditing(true))}
            aria-label={
              playerName
                ? `マイプロフィール ${playerName} Lv${profile.data?.playerLevel ?? 1} 称号 ${profile.data?.titleName ?? ""}`
                : "名前とアバターを決める"
            }
            className="topbar-plate topbar-player flex min-w-0 items-center gap-1 py-0.5 pl-1 pr-2 text-left sm:gap-1.5 sm:pl-1.5 sm:pr-2.5"
          >
            {playerAvatar ? (
              <img
                src={playerAvatar.src}
                alt=""
                aria-hidden="true"
                className="h-[36px] w-[26px] shrink-0 object-contain object-bottom sm:h-[42px] sm:w-[34px]"
                style={{ filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.55))" }}
              />
            ) : (
              <span
                aria-hidden="true"
                className="font-dot flex h-[36px] w-[26px] shrink-0 items-center justify-center text-[18px] text-[#5f7fb8] sm:h-[42px] sm:w-[34px]"
              >
                ？
              </span>
            )}
            <span className="min-w-0">
              <span
                className="font-dot topbar-player-name block whitespace-nowrap text-[13px] leading-tight text-white sm:text-[15px]"
                style={{ textShadow: "0 2px 0 rgba(0,0,0,0.65)", ["--name-len" as string]: [...(playerName ?? "名前を決める")].length }}
              >
                {playerName ?? "名前を決める"}
                {playerName && profile.data && (
                  <span className="nda-topbar-lv font-dot ml-1.5 rounded-full px-1.5 py-px align-middle text-[10px] font-black text-white">Lv{profile.data.playerLevel}</span>
                )}
              </span>
              {playerName && profile.data && (
                <span className="mt-0.5 block">
                  <TitleBadge titleId={profile.data.titleId} width={132} fit />
                </span>
              )}
            </span>
          </button>

          {/* Rivals-style centre icon buttons: mail / gift /
              scroll / friend / settings, all into その他. */}
          <div className="hidden shrink-0 items-center gap-1.5 self-center md:flex" aria-label="お知らせ・プレゼント・フレンド・設定">
            {[
              { label: t(lang, "mail"), badge: mailBadge, art: iconMail, go: () => goOther("mail") },
              { label: t(lang, "password"), badge: 0, art: iconGift, go: () => goOther("password") },
              { label: t(lang, "mission"), badge: missionBadge, art: iconScroll, go: () => setTab("mission") },
              { label: t(lang, "friend"), badge: friendRequestBadge, art: iconFriend, go: () => setTab("friend") },
              { label: t(lang, "settings"), badge: 0, art: iconGear, go: () => goOther("settings") },
            ].map((b) => (
              <button
                key={b.label}
                type="button"
                aria-label={b.badge ? `${b.label}（未読・未受取 ${b.badge}件）` : b.label}
                onClick={b.go}
                className="rivals-top-icon relative"
              >
                <img src={b.art} alt="" aria-hidden="true" draggable={false} />
                {!!b.badge && (
                  <span aria-hidden="true" className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[11px] font-bold text-white" style={{ background: "#e60033", boxShadow: "0 0 8px rgba(230,0,51,0.7)" }}>{b.badge}</span>
                )}
              </button>
            ))}
          </div>

          {/* ジュエル: gold-coin pill on a navy plate (モンストのゴールド表示風)。nda-jewel-topbar-restore-v1 上部UIは常時表示、ショップ内だけ買う時表示。 */}
          <div onPointerDown={playStockUiSe} className="topbar-plate topbar-cp flex min-w-0 flex-[1.1] items-center gap-1 px-2 py-1 sm:gap-1.5 sm:px-2.5">
            <CpCounter value={profile.data?.coins ?? 0} ready={!!profile.data} />
          </div>

          {/* Card total in a blue hexagon badge (モンストのランク表示風) */}
          <div onPointerDown={playStockUiSe} className="topbar-orb flex h-[42px] min-w-[42px] shrink-0 sm:h-[46px] sm:min-w-[46px] flex-col items-center justify-center self-center px-1" aria-hidden="true">
            <img src={cardCountBadgeArt} alt="" aria-hidden="true" draggable={false} className="topbar-orb-art" />
            <span className="font-dot text-[9px] leading-none text-[#bfe6ff]">カード</span>
            <span className="font-dot whitespace-nowrap leading-none text-white" style={{ textShadow: "0 2px 0 rgba(0,0,0,0.6)", fontSize: cards.length >= 10000 ? 11 : cards.length >= 1000 ? 13 : cards.length >= 100 ? 15 : 19, fontVariantNumeric: "tabular-nums" }}>
              {cards.length}
            </span>
          </div>

          {/* ガチャチケット (2026-12-17): エナジー制を廃止。
              毎日ログインで100枚、ガチャ1回で1枚消費。
              生成ドット絵チケット素材＋枚数表示。 */}
          <div
            onPointerDown={playStockUiSe}
            className="topbar-plate topbar-ticket relative flex min-w-0 flex-[1.2] items-center gap-1.5 px-2 py-1 sm:px-2.5"
            role="status"
            aria-label={`ガチャチケット ${profile.data?.summonEnergy ?? 100}枚。新しいカードのガチャに1枚使う。毎日ログインで100枚もらえる${(profile.data?.likeTicketInbox ?? 0) > 0 ? `。いいねチケットが${profile.data?.likeTicketInbox}枚届いている` : ""}`}
          >
            {(profile.data?.likeTicketInbox ?? 0) > 0 && (
              <button
                type="button"
                aria-label={`いいねチケット${profile.data?.likeTicketInbox}枚を受け取る`}
                disabled={claimLikeTickets.isPending}
                onClick={() => claimLikeTickets.mutate()}
                className="font-dot absolute -right-1.5 -top-2 z-30 flex min-h-[26px] min-w-[26px] items-center justify-center rounded-full px-1.5 text-[13px] font-black text-white"
                style={{ background: "linear-gradient(180deg,#ff7a9c,#e0245e)", border: "2px solid #fff", boxShadow: "0 3px 8px rgba(224,36,94,0.55)" }}
              >
                +{profile.data?.likeTicketInbox}
              </button>
            )}
            <img src={gachaTicketArt} alt="" aria-hidden="true" draggable={false} className="h-[30px] w-[54px] shrink-0 object-contain sm:h-[36px] sm:w-[64px]" style={{ filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.5))" }} />
            <span className="font-dot flex min-w-0 flex-col leading-none">
              <span className="nda-ticket-label whitespace-nowrap text-[11px] font-bold text-[#9adcff] sm:text-[12px]" title="新しいカードのガチャに1枚使うよ。毎日ログインで100枚もらえるよ。持っているカードはチケットなしで引けるよ。">ガチャチケット（毎日+100）</span>
              <span className="whitespace-nowrap text-[15px] font-bold text-[#ffe9a8] sm:text-[17px]" style={{ textShadow: "0 2px 0 rgba(0,0,0,0.65)", fontVariantNumeric: "tabular-nums" }}>
                {profile.data?.summonEnergy ?? 100}<span className="text-[9px] text-[#b8c6e8]">枚</span>
              </span>
            </span>
          </div>
        </div>
      </header>
      )}

      {bagOpen && (
        <div className="fixed inset-0 z-[65] overflow-y-auto" style={{ background: "linear-gradient(180deg,#fff8e6,#ffe9c9)", paddingTop: "calc(env(safe-area-inset-top,0px) + 8px)", overscrollBehavior: "none" }} role="dialog" aria-modal="true" aria-label="カバン">
          <div className="mx-auto max-w-3xl px-2 pb-10 lg:max-w-5xl">
            <div className="flex items-center justify-between px-2 pt-2">
              <span className="font-dot flex items-center gap-2 text-[18px] font-black text-[#5a3d05]">
                <img src={bagIconArt} alt="" aria-hidden="true" draggable={false} className="h-[36px] w-[36px] object-contain" />カバン
              </span>
              <button type="button" onClick={() => setBagOpen(false)} aria-label="カバンを閉じる" className="font-dot rounded-full px-4 py-2 text-[14px] font-black text-white" style={{ background: "linear-gradient(180deg,#ff8a7a,#d92b2b)", border: "1.5px solid #8a1408", boxShadow: "0 3px 0 #8a1408" }}>閉じる</button>
            </div>
            <ShopView cards={cards} mode="bag" />
          </div>
        </div>
      )}
      {likeTicketMsg && (
        <p role="status" className="font-dot fixed left-1/2 top-[calc(env(safe-area-inset-top,0px)+64px)] z-[90] -translate-x-1/2 whitespace-nowrap rounded-full px-4 py-2 text-[14px] font-black text-[#2a1c00]"
          style={{ background: "linear-gradient(180deg,#ffe27a,#f4b92f)", border: "2.5px solid #a87b14", boxShadow: "0 8px 22px rgba(122,82,0,0.45)" }}>
          {likeTicketMsg}
        </p>
      )}
      <main className={tab === "story" ? "relative z-10 mx-auto w-full max-w-3xl lg:max-w-5xl" : tab === "summon" ? "relative z-10 mx-auto w-full max-w-3xl min-h-0 flex-1 lg:max-w-[1440px]" : tab === "battle" ? "relative z-10 mx-auto w-full max-w-3xl shell-main-pb lg:max-w-[1600px]" : "relative z-10 mx-auto max-w-3xl shell-main-pb lg:max-w-5xl"}>
        {tab === "summon" && (
          <SummonView onDeck={() => setTab("deck")} onSettings={() => goOther("settings")} onBattle={() => { setBattleEntry({ mode: "cpu", nonce: Date.now() }); setTab("battle"); }} cards={cards} cardsReady={cardsQuery.isSuccess}
            topIcons={[
              { label: t(lang, "mail"), badge: mailBadge, art: iconMail, go: () => goOther("mail") },
              { label: t(lang, "password"), badge: 0, art: iconGift, go: () => goOther("password") },
              { label: "カバン", badge: 0, art: bagIconArt, go: () => setBagOpen(true) },
              { label: t(lang, "mission"), badge: missionBadge, art: iconScroll, go: () => setTab("mission") },
              { label: t(lang, "friend"), badge: friendRequestBadge, art: iconFriend, go: () => setTab("friend") },
              { label: t(lang, "settings"), badge: 0, art: iconGear, go: () => goOther("settings") },
            ]} />
        )}
        {tab === "story" && <StoryView onClose={() => { setBattleEntry({ mode: null, nonce: Date.now() }); setTab("battle"); }} cards={[...cards, ...rentalCards]} onBattleActiveChange={setBattleActive} onStoryBgmChange={setStoryBgmUrl} avatarId={profile.data?.avatarId ?? null}
          playerName={playerName} openingEligible={openingEligible}
          onRequestProfile={() => setOpeningProfile(true)}
          onOpeningComplete={() => { void startTutorial("summon"); }} />} {/* nda-first-flow-no-home-v1 王国到着後はホームを挟まず、そのまま広場のガチャ会話へ一貫してつなげる */}
        {tab === "cards" && (
          <CardsHubView
            cards={cards}
            onDeck={goDeck}
            onCollection={() => {
              setCollectionMyColle(null);
              setCollectionPaint(null);
              setCollectionTrade(null);
              setTab("collection");
            }}
            onMyColle={() => {
              setCollectionPaint(null);
              setCollectionTrade(null);
              setCollectionMyColle({ nonce: Date.now() });
              setTab("collection");
            }}
            onTrade={() => {
              setCollectionMyColle(null);
              setCollectionPaint(null);
              setCollectionTrade({ nonce: Date.now() });
              setTab("collection");
            }}
            onPaint={() => {
              setCollectionMyColle(null);
              setCollectionTrade(null);
              setCollectionPaint({ nonce: Date.now() });
              setTab("collection");
            }}
            onOpenCard={(id) => {
              setCollectionMyColle(null);
              setCollectionPaint(null);
              setCollectionTrade(null);
              setCollectionOpen({ id, nonce: Date.now() });
              setTab("collection");
            }}
          />
        )}
        {tab === "collection" && (
          <CollectionView cards={cards} rentals={rentalCards} onSummon={() => setTab("summon")} openCard={collectionOpen} openMyColle={collectionMyColle} openPaint={collectionPaint} openTrade={collectionTrade} />
        )}
        {tab === "deck" && <DeckView cards={cards} rentals={rentalCards} onBattleDeck={goBattleDeck} />}
        {tab === "battle" && (
          <Suspense fallback={<ChunkLoadingFallback />}><BattleView
            key={battleEntry.nonce}
            initialMode={battleEntry.mode === "score" || battleEntry.mode === "cave" ? null : battleEntry.mode}
            initialCave={battleEntry.mode === "cave"}
            initialScoreAttack={battleEntry.mode === "score"}
            onGoFriend={() => setTab("friend")}
            onGoStory={() => setTab("story")} /* nda-mode-select-v1 */
            friendBadge={friendRequestBadge}
            topIcons={[
              { label: t(lang, "mail"), badge: mailBadge, art: iconMail, go: () => goOther("mail") },
              { label: t(lang, "password"), badge: 0, art: iconGift, go: () => goOther("password") },
              { label: "カバン", badge: 0, art: bagIconArt, go: () => setBagOpen(true) },
              // nda-mission-sp-icon-v1: スマホ版にもミッションの
              // アイコンと枠（rivals-top-iconの生成枠）を出す。
              // PC上部と同じ5つ並びにそろえる。
              { label: t(lang, "mission"), badge: missionBadge, art: iconScroll, go: () => setTab("mission") },
              { label: t(lang, "friend"), badge: friendRequestBadge, art: iconFriend, go: () => setTab("friend") },
              { label: t(lang, "settings"), badge: 0, art: iconGear, go: () => goOther("settings") },
            ]}
            cards={[...cards, ...tutorialRentals, ...rentalCards]}
            initialCardId={battleCardId}
            initialDeck={battleDeck}
            onGoSummon={() => setTab("summon")}
            onBattleActiveChange={setBattleActive}
            onRankBgmActiveChange={setRankBgmActive}
            friendChallenge={friendBattle}
            storyBattle={tutorialBattle ? {
              nonce: tutorialBattle.nonce,
              enemyName: "スライム",
              enemySprite: 4,
              enemyHp: 520,
              enemyAtk: 24,
              enemyLv: 1,
              areaId: "rugaria",
              tutorial: true, // nda-tutorial-foes-v1 敵3体固定・1ターン目SPチャンスなし・レアリティなし
              battleBg: kingdomPlazaGachaBg, // nda-plaza-no-small-gacha-v1 広場背景（小ガチャなし）
              deckCardIds: tutorialBattle.cardIds,
              deckItemIds: tutorialBattle.itemIds,
              onEnd: (won: boolean) => {
                // nda-first-flow-no-home-v1: バトル後はホームへ
                // 戻らず、王国の広場の場面でチュリアの会話
                // （勝利＝ストーリーへの橋渡し／敗北＝再挑戦）へ。
                setTutorialBattle(null);
                try {
                  window.dispatchEvent(new CustomEvent("nda-tut", { detail: { type: "battle-end", won } }));
                } catch { /* ignore */ }
              },
            } : null}
          /></Suspense>
        )}
        {tab === "shop" && <ShopView cards={cards} />}
        {tab === "mission" && <Suspense fallback={null}><MissionsView /></Suspense>}
        {tab === "friend" && (
          <Suspense fallback={null}><FriendsView onChallenge={(f) => {
            setFriendBattle({ targetId: f.userId, targetName: f.name, nonce: Date.now() });
            setBattleEntry({ mode: null, nonce: Date.now() });
            setTab("battle");
          }} /></Suspense>
        )}
        {tab === "utility" && <Suspense fallback={null}><OtherView key={otherEntry.nonce} initialSection={otherEntry.section} onTutorial={startTutorial} /></Suspense>}
        {/* The debug reset lives below the other tabs only: on
            the summon tab it would push the one-screen summon
            layout into scrolling. It stays reachable from
            コレクション / バトル / お題. */}
        {tab === "cards" && <DebugReset />} {/* nda-debug-cards-only-v1 カード下部だけ */}
      </main>
      {friendReqPopup && !challengePopup && (
        <div className="nda-friend-request-popup-v1 nda-popup-left fixed z-[91]">
          <div role="alertdialog" aria-label={`${friendReqPopup.name}からフレンド申請が来た`}
            className="font-dot w-full max-w-md rounded-3xl border-2 border-[#0369a1] px-4 py-3 text-center shadow-[0_4px_0_#024a73,0_16px_36px_rgba(3,105,161,0.45)]"
            style={{ background: "linear-gradient(180deg,#f0f9ff,#d6ecfd 58%,#bfe3fb)" }}>
            <div className="flex items-center justify-center gap-3">
              {avatarById(friendReqPopup.avatarId) && (
                <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white" style={{ border: "2.5px solid #2f9be8" }}>
                  <img src={avatarById(friendReqPopup.avatarId)!.src} alt="" className="h-12 w-10 object-contain" draggable={false} />
                </span>
              )}
              <p className="text-left text-[17px] font-black leading-snug text-[#083a5c]">
                {friendReqPopup.name}から<br />フレンド申請が来た！
                {friendRequestBadge > 1 && (
                  <span className="ml-1 rounded-full bg-[#e60033] px-2 py-0.5 text-[12px] font-black text-white">あと{friendRequestBadge - 1}件</span>
                )}
              </p>
            </div>
            <div className="mt-2.5 flex justify-center gap-2">
              <button type="button" disabled={respondFriendReq.isPending}
                className="min-h-[48px] rounded-full border-2 border-[#1e7d32] px-7 text-[16px] font-black text-white shadow-[0_3px_0_#14532d] disabled:opacity-50"
                style={{ background: "linear-gradient(180deg,#4ade80,#22c55e)", textShadow: "0 1px 2px rgba(0,0,0,0.4)" }}
                onClick={() => respondFriendReq.mutate({ userId: friendReqPopup.userId, accept: true })}>
                承諾する
              </button>
              <button type="button" disabled={respondFriendReq.isPending}
                className="min-h-[48px] rounded-full border-2 border-[#7fb6d9] bg-white px-5 text-[15px] font-bold text-[#0369a1] disabled:opacity-50"
                onClick={() => setFriendReqPopup(null)}>
                あとで
              </button>
              <button type="button" disabled={respondFriendReq.isPending}
                className="min-h-[48px] rounded-full border-2 border-[#e0a3a3] bg-white px-5 text-[15px] font-bold text-[#b3261e] disabled:opacity-50"
                onClick={() => respondFriendReq.mutate({ userId: friendReqPopup.userId, accept: false })}>
                拒否
              </button>
            </div>
          </div>
        </div>
      )}
      {friendFormedPopup && (
        <div className="nda-friend-formed-popup-v1 nda-popup-left fixed z-[91]">
          <div role="status" aria-label={`${friendFormedPopup.name}とフレンドになった`}
            className="font-dot w-full max-w-md rounded-3xl px-4 py-3">
            <p className="flex items-center gap-2.5 text-left text-[16px] font-black leading-snug">
              {avatarById(friendFormedPopup.avatarId) ? (
                <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white" style={{ border: "2px solid #f4c92f" }}>
                  <img src={avatarById(friendFormedPopup.avatarId)!.src} alt="" aria-hidden="true" draggable={false} className="h-9 w-8 object-contain" />
                </span>
              ) : (
                <img src={iconFriend} alt="" aria-hidden="true" draggable={false} className="h-9 w-9 shrink-0 object-contain" />
              )}
              <span>{friendFormedPopup.name}と<br />フレンドになった！</span>
            </p>
          </div>
        </div>
      )}
      {obtainPopup && (
        <div className="nda-obtain-popup-v1 nda-popup-left fixed z-[91]" data-nda-obtain-popup={obtainPopup.kind}>
          <div role="status" aria-label={`${obtainPopup.label}をゲット`}
            className="font-dot w-full max-w-md rounded-3xl px-4 py-3">
            <p className="flex items-center gap-2.5 text-left text-[16px] font-black leading-snug">
              <img src={obtainPopup.kind === "battleBgm" ? navBattleIcon : obtainPopup.kind === "gachaSkin" || obtainPopup.kind === "rental" ? iconGift : obtainPopup.kind === "homeBg" ? iconStory : iconCrown} alt="" aria-hidden="true" draggable={false} className="h-9 w-9 shrink-0 object-contain" />
              <span>{OBTAIN_KIND_LABEL[obtainPopup.kind]}ゲットだ！<br />{obtainPopup.label.replace(/^(ホーム背景|バトルBGM|ホームBGM|ガチャスキン|レンタルカード)/, "")}</span>
            </p>
          </div>
        </div>
      )}

      {mysteryPopup && !battleActive && (
        <div className="nda-mystery-popup-v1 nda-popup-left fixed z-[92]">
          <button type="button"
            aria-label={`ミステリートレード成立。${mysteryPopup.cardName}をゲット。タップで成立画面へ`}
            className="font-dot w-full max-w-md px-4 py-3 text-left"
            style={{ background: "linear-gradient(180deg,#a855f7 0 48%,#6d28d9 49% 100%)", border: "3px solid #3b0764", boxShadow: "0 5px 0 #3b0764,0 16px 36px rgba(76,29,149,0.55)" }}
            onClick={() => {
              const id = mysteryPopup.listingId;
              setMysteryPopup(null);
              setCollectionMyColle(null);
              setCollectionPaint(null);
              setCollectionTrade({ nonce: Date.now(), listingId: id });
              setTab("collection");
            }}>
            <span className="flex items-center gap-2.5 text-[16px] font-black leading-snug text-white" style={{ textShadow: "2px 2px 0 #3b0764" }}>
              <span aria-hidden="true" className="text-[30px] leading-none text-[#fde68a]">?</span>
              <span>ミステリートレード成立！<br />「{mysteryPopup.cardName}」ゲット！タップで成立画面へ</span>
              <span aria-hidden="true" className="text-[30px] leading-none">?</span>
            </span>
          </button>
        </div>
      )}
      {challengePopup && (
        <div className="nda-friend-challenge-v1 nda-popup-left fixed z-[90]">
          <div role="alertdialog" aria-label={`${challengePopup.fromName}に対戦を申し込まれた`}
            className="font-dot w-full max-w-md rounded-3xl border-2 border-[#a87b14] px-4 py-3 text-center shadow-[0_4px_0_#6e4f08,0_16px_36px_rgba(74,48,8,0.45)]"
            style={{ background: "linear-gradient(180deg,#fffaf0,#f7ead0 58%,#ecd9a8)" }}>
            <p className="flex items-center gap-2.5 text-left text-[16px] font-bold text-[#4a3200]">
              <img src={navBattleIcon} alt="" aria-hidden="true" draggable={false} className="h-9 w-9 shrink-0 object-contain" />
              {challengePopup.fromName}から対戦の申し込み！
            </p>
            <div className="mt-2 flex justify-center gap-2">
              <button type="button"
                className="rounded-full border-2 border-[#a87b14] bg-gradient-to-b from-[#ffe9a8] to-[#e8b93e] px-6 py-2 text-[16px] font-bold text-[#5a3d00] shadow-[0_2px_0_#6e4f08]"
                onClick={() => {
                  const c = challengePopup;
                  setChallengePopup(null);
                  void api.respondFriendChallenge({ id: c.id, accept: true }).catch(() => {});
                  setFriendBattle({ roomCode: c.roomCode, nonce: Date.now() });
                  setBattleEntry({ mode: null, nonce: Date.now() });
                  setTab("battle");
                }}>
                承諾してデッキを選ぶ
              </button>
              <button type="button"
                className="rounded-full border-2 border-[#a87b14] bg-[#fffaf0] px-5 py-2 text-[15px] font-bold text-[#8a6a24]"
                onClick={() => {
                  const c = challengePopup;
                  setChallengePopup(null);
                  void api.respondFriendChallenge({ id: c.id, accept: false }).catch(() => {});
                }}>
                断る
              </button>
            </div>
          </div>
        </div>
      )}

      {!battleActive && tab !== "story" && !firstFlow && ( /* nda-chrome-until-return-v1 元の画面に戻るまで下部UIなし。nda-first-flow-no-home-v1 初回は下部ナビも出さない */
      <nav
        className="rivals-nav fixed inset-x-0 bottom-0 z-30 shell-pb"
        aria-label="画面切り替え"
      >
        <div className="mx-auto flex max-w-3xl lg:max-w-5xl">
          {tabs.map((t) => {
            // コレクション / デッキ編成 are sub-screens of the
            // カード hub, so the カード tab stays lit there too.
            const active = t.active;
            return (
            <button
              key={t.id}
              type="button"
              onPointerDown={playBottomNavTapSe}
              onClick={t.onClick}
              aria-current={active ? "page" : undefined}
              aria-label={t.label}
              className="relative flex min-h-[64px] flex-1 flex-col items-center justify-center gap-0.5 px-0.5 py-1 font-dot text-[11px] sm:text-[13px]"
              style={{ color: active ? "#8a5a00" : "#4a3a14" }}
            >
              <img
                src={t.icon ?? iconShare}
                alt=""
                aria-hidden="true"
                draggable={false}
                className="rivals-nav-icon"
              />
              <span className="rivals-nav-label whitespace-nowrap">{t.label}</span>
            </button>
            );
          })}
        </div>
      </nav>
      )}

      {langGuide && (
        <div className="nda-lang-v2 nda-lang-lock-v1 nda-dotui-lang-v1 fixed inset-0 z-[400]" role="dialog" aria-modal="true" aria-label={t(langPick, "chooseLanguage")}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}
          onKeyDown={(e) => { if (e.key !== "Tab") e.stopPropagation(); }}>
          <div className="nda-lang-v2__sheet font-dot">
            <h2 className="nda-lang-v2__title">{t(langPick, "chooseLanguage")}</h2>
            <p className="nda-lang-v2__sub">{t(langPick, "laterChange")}</p>
            <div className="nda-lang-v2__grid" role="radiogroup" aria-label={t(langPick, "language")}>
              {LANGUAGES.map((l) => {
                const selected = langPick === l.code;
                return (
                  <button key={l.code} type="button" role="radio" aria-checked={selected} aria-label={l.label}
                    onClick={() => { setLangPick(l.code); setLang(l.code); }}
                    className={`nda-lang-v2__btn${selected ? " is-selected" : ""}`}>
                    {selected && <span className="nda-lang-v2__check" aria-hidden="true">✓</span>}
                    <span className="nda-lang-v2__label">{l.label}</span>
                    <span className="nda-lang-v2__code" aria-hidden="true">{l.code.toUpperCase()}</span>
                  </button>
                );
              })}
            </div>
            <button type="button" className="nda-lang-v2__decide"
              onClick={() => {
                setLang(langPick);
                setLangGuide(false);
                if (shouldShowPerfGuide()) { perfGuideNextRef.current = "title"; setPerfGuide(true); }
                else if (!getNetConsent()) { consentNextRef.current = "title"; setConsentGuide(true); } // nda-net-consent-v1
              }}>
              {t(langPick, "decide")}
            </button>
          </div>
        </div>
      )}

      {perfGuide && !langGuide && (
        <div className="nda-perf-guide-v1 nda-fps-first-v1 fixed inset-0 z-[410] flex items-center justify-center bg-black/70 p-4"
          role="dialog" aria-modal="true" aria-label="パフォーマンス設定">
          <div className="font-dot w-full max-w-md rounded-[26px] border-[3px] border-[#a87b14] px-5 py-5 text-center shadow-[0_6px_0_#6e4f08,0_24px_50px_rgba(74,48,8,0.5)]"
            style={{ background: "linear-gradient(180deg,#fffaf0,#f7ead0 58%,#ecd9a8)", transform: levelUpLeaving ? "translateY(calc(-100% - 2rem))" : "translateY(0)", opacity: levelUpLeaving ? 0.15 : 1, transition: "transform 0.48s cubic-bezier(0.5,0,0.8,0.4), opacity 0.48s ease-in" }}>
            <h2 className="text-[23px] font-black text-[#4a3200]">FPSを決めてね</h2>
            <p className="mt-1.5 text-[13.5px] font-bold leading-relaxed text-[#7a5a1e]">
              端末の重さに合わせて選んでね。<br />あとで設定から変えられるよ。
            </p>
            <div className="mt-4 grid grid-cols-3 gap-2" role="radiogroup" aria-label="FPSを選ぶ">
              {([
                { v: 30 as FpsMode, label: "30", sub: "軽い", desc: "重い・熱い時", on: "linear-gradient(180deg,#9fe8b0,#3ecf5a)", edge: "#1e7d32" },
                { v: 60 as FpsMode, label: "60", sub: "標準", desc: "おすすめ", on: "linear-gradient(180deg,#ffe27a,#e8b81e)", edge: "#a87b14" },
                { v: 120 as FpsMode, label: "120", sub: "なめらか", desc: "高性能な端末", on: "linear-gradient(180deg,#a8dcff,#38bdf8)", edge: "#0369a1" },
              ]).map((o) => {
                const selected = perfGuideFps === o.v;
                return (
                  <button key={o.v} type="button" role="radio" aria-checked={selected}
                    aria-label={`FPS ${o.label} ${o.sub}${selected ? "（選択中）" : ""}`}
                    onClick={() => setPerfGuideFps(setFpsMode(o.v))}
                    className="font-dot min-h-[84px] rounded-2xl px-1 py-2 active:translate-y-[1px]"
                    style={{
                      background: selected ? o.on : "linear-gradient(180deg,#fffdf4,#f3e5bd)",
                      border: `3px solid ${selected ? o.edge : "#c9b078"}`,
                      boxShadow: selected ? `0 4px 0 ${o.edge}, 0 0 16px ${o.edge}66, inset 0 1px 0 #fff` : "0 2px 0 rgba(110,79,8,0.55), inset 0 1px 0 #fff",
                      color: selected ? "#1d2c05" : "#7a6a45",
                    }}>
                    <span className="block text-[24px] font-black leading-none">{selected ? "● " : ""}{o.label}</span>
                    <span className="mt-1.5 block text-[13px] font-black leading-none">{o.sub}</span>
                    <span className="mt-1 block text-[10.5px] font-bold leading-none">{o.desc}</span>
                  </button>
                );
              })}
            </div>
            <button type="button"
              className="font-dot mt-4 min-h-[56px] w-full rounded-full border-[3px] border-[#a87b14] text-[18px] font-black text-[#2a1c00] shadow-[0_4px_0_#6e4f08] active:translate-y-[1px]"
              style={{ background: "linear-gradient(180deg,#ffe27a,#e8b81e)" }}
              onClick={() => {
                markPerfGuideSeen();
                setPerfGuide(false);
                if (!getNetConsent()) { consentNextRef.current = perfGuideNextRef.current; setConsentGuide(true); } // nda-net-consent-v1
                else if (perfGuideNextRef.current === "tutorial") setTutorialWelcome(true);
              }}>
              これで始める
            </button>
          </div>
        </div>
      )}

      {consentGuide && !langGuide && !perfGuide && (
        <div className="nda-net-consent-v2 fixed inset-0 z-[420] flex items-center justify-center bg-black/70 p-3"
          role="dialog" aria-modal="true" aria-label="外部通信について" data-nda-net-consent="v2"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}>
          <div className="font-dot flex max-h-[96dvh] w-full max-w-md flex-col overflow-hidden rounded-[24px] border-[3px] border-[#a87b14] shadow-[0_6px_0_#6e4f08,0_24px_50px_rgba(74,48,8,0.5)]"
            style={{ background: "linear-gradient(180deg,#fffaf0,#f7ead0 58%,#ecd9a8)" }}>
            <div className="min-h-0 flex-1 overflow-y-auto px-4 pt-4 pb-2">
            <h2 className="text-center text-[21px] font-black leading-tight text-[#4a3200]">外部通信について</h2>
            <p className="mt-1 text-center text-[12.5px] font-bold leading-snug text-[#6b4d12]">
              始める前に選んでね。あとで設定から変えられるよ。
            </p>
            <p className="mt-2.5 text-[13px] font-bold leading-relaxed text-[#6b4d12]">
              <span className="text-[#1e7d32]">通信して始める</span>と、セーブ・オンライン対戦・トレード・フレンド・カード生成でサーバーと通信するよ。送るのは端末ID・プレイヤー名・所持カードやデッキ・入力した名前だよ。オリカの絵を作る時は、名前と見た目の指示をイラスト生成サービスへ送る場合があるよ。アクセス解析や広告の送信はないよ。降臨ランキング公開は任意ONの時だけだよ。
            </p>
            <p className="mt-2 text-[13px] font-bold leading-relaxed text-[#6b4d12]">
              <span className="text-[#1e6fe8]">通信しないで始める</span>と、この端末の中だけで遊ぶ形になるよ。ストーリー・CPU対戦・ガチャ・デッキ編成は遊べて、オリカの絵は端末の中で作るよ。オンライン対戦・トレード・フレンド・「世界で1枚だけ」の所有は使えないよ。セーブは通信する側とは別だよ。
            </p>
            <p data-nda-offline-quality-warn="v1" className="mt-2.5 rounded-2xl border-[3px] border-[#c62828] bg-[#fff1f1] px-3 py-2 text-[14px] font-black leading-relaxed text-[#b71c1c]">
              注意：通信しない場合、生成されるカードの絵のクオリティは下がります。名前の意味や細かい見た目の再現も弱くなります。高品質なカード絵で遊びたい場合は「通信して始める」を選んでね。
            </p>
            <p className="mt-2 text-[12.5px] font-bold leading-snug text-[#6b4d12]">
              今までのセーブを使うなら「通信して始める」を選んでね。
            </p>
            </div>
            <div className="shrink-0 px-4 pt-2 pb-4">
            <button type="button" data-nda-net-consent="yes"
              className="font-dot min-h-[52px] w-full rounded-full border-[3px] border-[#a87b14] text-[18px] font-black text-[#2a1c00] shadow-[0_4px_0_#6e4f08] active:translate-y-[1px]"
              style={{ background: "linear-gradient(180deg,#ffe27a,#e8b81e)" }}
              onClick={() => {
                setNetConsent("yes");
                setConsentGuide(false);
                if (consentNextRef.current === "tutorial") setTutorialWelcome(true);
              }}>
              通信して始める
            </button>
            <button type="button" data-nda-net-consent="no"
              className="font-dot mt-3 min-h-[52px] w-full rounded-full border-[3px] border-[#0b3f8f] text-[17px] font-black text-white shadow-[0_4px_0_#0b3f8f] active:translate-y-[1px]"
              style={{ background: "linear-gradient(180deg,#7cc7ff,#1e6fe8)" }}
              onClick={() => {
                setNetConsent("no");
                setConsentGuide(false);
                if (consentNextRef.current === "tutorial") setTutorialWelcome(true);
              }}>
              通信しないで始める
              <span className="block text-[12px] font-black text-[#ffe1e1]">カード絵のクオリティは下がります</span>
            </button>
            </div>
          </div>
        </div>
      )}

      {tutorialWelcome && !tutorialKind && !perfGuide && (
        <TutorialWelcome
          onSkip={() => setTutorialWelcome(false)}
          onStart={(kind) => {
            // nda-tutorial-noskip-v1: スキップ不可。完了記録は
            // 最後まで終わったときだけ付く。
            setTutorialWelcome(false);
            startTutorial(kind);
          }}
        />
      )}

      {tutorialKind && (
        <TutorialOverlay
          // nda-tutorial-deck-stuck-v1: kind が summon→deck に
          // 変わっても同じ実体が残ると step が item-done-talk の
          // まま残り「デッキ編成へ」で進まなかった。kind ごとに
          // 作り直して initialStep(kind) から始める。
          key={tutorialKind}
          kind={tutorialKind}
          cards={cards}
          playerName={playerName}
          summonEnergy={profile.data?.summonEnergy ?? 50}
          onClose={() => { setTutorialKind(null); setTutorialRentals([]); }}
          onStart={startTutorial}
          onGoSummon={() => {
            setTutorialKind(null);
            setTutorialRentals([]);
            setTutorialParty(null);
            setTutorialBattle(null);
            setTab("summon");
          }}
          onGoStory={() => {
            // nda-tutorial-story-handoff-v1: バトルチュートリアル
            // 終了後はそのままストーリーモードへ入る。
            setTutorialKind(null);
            setTutorialRentals([]);
            setTutorialParty(null);
            setTutorialBattle(null);
            setTab("story");
          }}
          onStartBattle={() => {
            // パーティ準備が間に合っていなくても詰まらないよう、
            // その場で組み直してからバトルへ入る。
            void (async () => {
              let party = tutorialParty;
              if (!party) {
                const built = await buildTutorialParty(cards, null);
                setTutorialRentals(built.rentals);
                party = { cardIds: built.cardIds, itemIds: built.itemIds };
                setTutorialParty(party);
              }
              const nonce = Date.now();
              setTutorialBattle({ nonce, cardIds: party.cardIds, itemIds: party.itemIds });
              setBattleEntry({ mode: "cpu", nonce });
              setBattleDeck({ cardIds: party.cardIds, itemIds: party.itemIds, nonce });
              setTab("battle");
            })();
          }}
          onGoBattle={() => {
            setBattleEntry({ mode: null, nonce: Date.now() });
            setBattleDeck(null);
            setBattleCardId(null);
            setTab("battle");
          }}
        />
      )}

      {myProfileOpen && profile.data && (
        <MyProfileModal
          profile={profile.data}
          speciesList={cards.map((c) => (c.appearance as Appearance | undefined)?.species)}
          onEditNameAvatar={() => { setMyProfileOpen(false); setProfileEditing(true); }}
          onClose={() => setMyProfileOpen(false)}
        />
      )}
      {levelUpPop != null && profile.data && (
        <div
          className="nda-levelup-popup pointer-events-none nda-popup-left fixed z-[90]"
          role="alertdialog"
          aria-label={`レベルアップ Lv${levelUpPop}`}
        >
          <div
            className="font-dot w-full max-w-md rounded-3xl border-2 border-[#a87b14] px-4 py-3 text-center shadow-[0_4px_0_#6e4f08,0_16px_36px_rgba(74,48,8,0.45)]"
            style={{ background: "linear-gradient(180deg,#fffaf0,#f7ead0 58%,#ecd9a8)", opacity: levelUpLeaving ? 0 : 1, transform: levelUpLeaving ? "translateX(-18px)" : "translateX(0)", transition: "opacity 0.5s ease, transform 0.5s ease" }}
          >
            <p className="flex items-center gap-2.5 text-left text-[17px] font-bold text-[#4a3200]">
              <img src={gachaTicketArt} alt="" aria-hidden="true" draggable={false} className="h-9 w-9 shrink-0 object-contain" />
              レベルアップ！ Lv{levelUpPop}
            </p>
            <div className="mt-1.5 flex justify-start pl-11">
              <TitleBadge titleId={profile.data.titleId} level={levelUpPop} width={150} />
            </div>
          </div>
        </div>
      )}

      {((needsProfileSetup && !openingEligible) || profileEditing || openingProfile) && (
        <ProfileSetup
          initialName={playerName ?? ""}
          initialAvatarId={profile.data?.avatarId ?? null}
          editing={profileEditing && !!playerName}
          onDone={() => {
            const firstProfile = openingProfile || needsProfileSetup;
            setProfileEditing(false); setOpeningProfile(false);
            // nda-fix9-20261231: 名前入力後、はじめにストーリーを
            // スキップするか聞く（既存の名前変更では聞かない）。
            // nda-opening-skip-ask-before-name-v1: オープニング対象は
            // story側で「名前だけは思い出せる」前に聞くため、ここでは
            // 重ねて出さない（選択前に広場処理が始まる競合防止）。
            if (firstProfile && !openingEligible && !loadTutorialState().welcomed && !openingDoneLocal) setStorySkipAsk(true);
          }}
          onCancel={() => { setProfileEditing(false); setOpeningProfile(false); }}
        />
      )}

      {storySkipAsk && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/75 p-4" role="dialog" aria-modal="true" aria-label="ストーリーをスキップしますか" data-nda-story-skip-ask="v1" data-nda-dotui-skip="v1">
          <div className="font-dot w-full max-w-md rounded-[26px] border-[3px] border-[#a87b14] px-5 py-6 text-center shadow-[0_6px_0_#6e4f08,0_24px_50px_rgba(74,48,8,0.5)]"
            style={{ background: "linear-gradient(180deg,#fffaf0,#f7ead0 58%,#ecd9a8)" }}>
            <h2 className="text-[24px] font-black text-[#4a3200]">ストーリーをスキップする？</h2>
            <p className="mt-2 text-[14px] font-bold leading-relaxed text-[#7a5a1e]">
              スキップすると操作チュートリアルから始まるよ。<br />ストーリーはあとでモードセレクトから見られるよ。
            </p>
            <button type="button" data-nda-story-skip-ask="skip"
              className="mt-5 min-h-[58px] w-full rounded-full border-[3px] border-[#8a5a00] text-[19px] font-black text-[#2a1c00] shadow-[0_4px_0_#6e4f08,0_0_20px_rgba(244,201,47,.8)] active:translate-y-[1px]"
              style={{ background: "linear-gradient(180deg,#ffe98a,#f4b92f)" }}
              onClick={() => {
                setStorySkipAsk(false);
                try {
                  const v = JSON.parse(window.localStorage.getItem("nda-story-v2") || "null") ?? {};
                  window.localStorage.setItem("nda-story-v2", JSON.stringify({ ...v, opening: "done", openingDone: true, introDone: true }));
                  window.localStorage.setItem(HOME_ARRIVAL_KEY, "1");
                } catch { /* ignore */ }
                void (async () => {
                  try { await (api as unknown as { claimStoryReward: (a: { episode: number }) => Promise<unknown> }).claimStoryReward({ episode: 1 }); } catch { /* 受取済み等は無視 */ }
                })();
                void startTutorial("summon");
              }}>
              スキップして始める
            </button>
            <button type="button" data-nda-story-skip-ask="watch"
              className="mt-3 min-h-[54px] w-full rounded-full border-[3px] border-[#0b3f8f] text-[18px] font-black text-white shadow-[0_4px_0_#0b3f8f] active:translate-y-[1px]"
              style={{ background: "linear-gradient(180deg,#7cc7ff,#1e6fe8)" }}
              onClick={() => { setStorySkipAsk(false); setTab("story"); }}>
              ストーリーを見る
            </button>
          </div>
        </div>
      )}

      {installGuide && titleState === "gone" && (
        <InstallGuide onDone={() => setInstallGuide(false)} />
      )}

      {titleState !== "gone" && (
        <TitleScreen
          heroCards={titleHeroCards}
          leaving={titleState === "leaving"}
          onStart={() => {
            if (langGuideRef.current || perfGuideRef.current || consentGuideRef.current) return; // nda-lang-lock-v1 nda-fps-first-v1 nda-net-consent-v1 選択中は開始しない
            if (titleState !== "show") return;
            // nda-rurihime-recovery-v1: 次のSTARTで、詰まった
            // チュートリアルをカード名入力の手前へ一度だけ戻す。
            recoverRurihimeTutorial(playerName);
            // nda-title-start-only-v1: TAP滞在なし。最初のタップで
            // 音を解錠してそのまま開始する（STARTオンリー）。
            armTitleAudio();
            menuBgmRef.current?.play();
            // nda-title-blackout-v1: 暗転→黒保持→明転 (PC・スマホ共通)
            setTitleState("leaving");
            setTitleBlackout(true);
            window.setTimeout(() => setTitleState("gone"), 680);
            window.setTimeout(() => setTitleBlackout(false), 1550);
          }}
        />
      )}
      {firstFlowBlackout && <div aria-hidden="true" style={{ position: "fixed", inset: 0, zIndex: 90, background: "#000" }} />}
      {titleBlackout && <div className="title-blackout" aria-hidden="true" />}
    </div>
  );
}
