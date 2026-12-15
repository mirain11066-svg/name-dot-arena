// @ts-nocheck
// 作品別バッチ振り分け
// カードデータ（作品別ファイル。旧 generate.ts L84966-L87329）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { ABBACCHIO_NAMES, AKIRA_NAMES, ALESSI_NAMES, ANASUI_NAMES, ANGELO_NAMES, AVDOL_NAMES,
  AYA_NAMES, BOINGO_NAMES, BRUFORD_NAMES, BUCCIARATI_NAMES, CAESAR_NAMES, CHARMINGMAN_NAMES,
  CIOCCOLATA_NAMES, DARBY_NAMES, DIAVOLO_NAMES, DIEGO_NAMES, DIO1_NAMES, DIO3_NAMES, DIRE_NAMES,
  DOPPIO_NAMES, DRAGONA_NAMES, EMPORIO_NAMES, ENYA_NAMES, ERMES_NAMES, ESIDISI_NAMES, FF_NAMES,
  FUGO_NAMES, GHIACCIO_NAMES, GIORNO_NAMES, GUCCIO_NAMES, GYRO_NAMES, HAZAMADA_NAMES,
  HOLHORSE_NAMES, HOTPANTS_NAMES, IGGY_NAMES, JGEIL_NAMES, JOBIN_NAMES, JODIO_NAMES, JOHNNY_NAMES,
  JOLYNE_NAMES, JONATHAN_NAMES, JOSEPH_NAMES, JOSHU_NAMES, JOSUKE8_NAMES, JOSUKE_NAMES,
  KAATO_NAMES, KARS_NAMES, KEICHO_NAMES, KENZO_NAMES, KIRA_NAMES, KOICHI_NAMES, LISA_NAMES,
  LUCY_NAMES, MAMEZUKU_NAMES, MARIAH_NAMES, MELONE_NAMES, MIDLER_NAMES, MIKITAKA_NAMES,
  MISTA_NAMES, NARANCIA_NAMES, NDOUL_NAMES, OINGO_NAMES, OKUYASU_NAMES, PACO_NAMES, PESCI_NAMES,
  PETSHOP_NAMES, POLNAREFF_NAMES, POLPO_NAMES, PROSCIUTTO_NAMES, PUCCI_NAMES, RIKIEL_NAMES,
  RINGO_NAMES, RISOTTO_NAMES, ROHAN_NAMES, RUBBER_NAMES, SANDMAN_NAMES, SANTANA_NAMES, SECCO_NAMES,
  SHIGECHI_NAMES, SPEEDWAGON_NAMES, STRAIZO_NAMES, STROHEIM_NAMES, TAMAMI_NAMES, TARKUS_NAMES,
  TDARBY_NAMES, TONIO_NAMES, TOORU_NAMES, TRISH_NAMES, USAGI_JOJO_NAMES, VALENTINE_NAMES,
  VANILLA_NAMES, VERSUS_NAMES, WAMUU_NAMES, WEATHER_NAMES, WEKAPIPO_NAMES, YASUHO_NAMES,
  YUKAKO_NAMES, ZEPPELI_NAMES, abbacchioCard, akiraCard, alessiCard, anasuiCard, angeloCard,
  avdolCard, ayaCard, boingoCard, brufordCard, bucciaratiCard, caesarCard, charmingmanCard,
  cioccolataCard, darbyCard, diavoloCard, diegoCard, dio1Card, dio3Card, direCard, doppioCard,
  dragonaCard, emporioCard, enyaCard, ermesCard, esidisiCard, ffCard, fugoCard, ghiaccioCard,
  giornoCard, guccioCard, gyroCard, hazamadaCard, holhorseCard, hotpantsCard, iggyCard, jgeilCard,
  jobinCard, jodioCard, johnnyCard, jolyneCard, jonathanCard, josephCard, joshuCard, josuke8Card,
  josukeCard, kaatoCard, karsCard, keichoCard, kenzoCard, kiraCard, koichiCard, lisaCard, lucyCard,
  mamezukuCard, mariahCard, meloneCard, midlerCard, mikitakaCard, mistaCard, naranciaCard,
  ndoulCard, oingoCard, okuyasuCard, pacoCard, pesciCard, petshopCard, polnareffCard, polpoCard,
  prosciuttoCard, pucciCard, rikielCard, ringoCard, risottoCard, rohanCard, rubberCard,
  sandmanCard, santanaCard, seccoCard, shigechiCard, speedwagonCard, straizoCard, stroheimCard,
  tamamiCard, tarkusCard, tdarbyCard, tonioCard, tooruCard, trishCard, usagiJojoCard,
  valentineCard, vanillaCard, versusCard, wamuuCard, weatherCard, wekapipoCard, yasuhoCard,
  yukakoCard, zeppeliCard } from "./jojo";
import { ABENGANE_NAMES, ALLUKA_NAMES, AMORI_NAMES, BABIMYNA_NAMES, BAISE_NAMES, BARA_NAMES,
  BASHO_NAMES, BEANS_NAMES, BENJAMIN_NAMES, BILL_NAMES, BINOLT_NAMES, BISCUIT_NAMES,
  BONOLENOV_NAMES, BOTOBAI_NAMES, BUHARA_NAMES, CAMMILA_NAMES, CANARY_NAMES, CHEADLE_NAMES,
  CHEETU_NAMES, CHROLLO_NAMES, COLT_NAMES, DALZOLLENE_NAMES, FEITAN_NAMES, FRANKLIN_NAMES,
  FUGETSU_NAMES, GENTHRU_NAMES, GERU_NAMES, GINGA_NAMES, GING_NAMES, GINTA_NAMES, GORINU_NAMES,
  GOTOH_NAMES, HALKENBURG_NAMES, HANZO_NAMES, HINRICHT_NAMES, HISOKA_NAMES, IKALGO_NAMES,
  ILLUMI_NAMES, KACHO_NAMES, KALLUTO_NAMES, KANZAI_NAMES, KIKYO_NAMES, KILLUA_NAMES, KITE_NAMES,
  KNOV_NAMES, KNUCKLE_NAMES, KOMUGI_NAMES, KORTOPI_NAMES, KURAPICA_NAMES, KURTON_NAMES,
  Kastro_NAMES, LEOL_NAMES, LEORIO_NAMES, LIGHT_NAMES, LIPPO_NAMES, MACHI_NAMES, MELEORON_NAMES,
  MENCHI_NAMES, MERUEM_NAMES, MILLUKI_NAMES, MIZAISTOM_NAMES, MORAU_NAMES, MORENA_NAMES,
  NEON_NAMES, NETERO_NAMES, NOBUNAGA_HXH_NAMES, PAKUNODA_NAMES, PALM_NAMES, PARISTON_NAMES,
  PHINKS_NAMES, PITOU_NAMES, POKKLE_NAMES, PONZU_NAMES, POUF_NAMES, PYON_NAMES, QUEEN_NAMES,
  RAMMOT_NAMES, RAZOR_NAMES, RIEVELT_NAMES, SACCHO_NAMES, SADASO_NAMES, SENRITSU_NAMES,
  SHALNARK_NAMES, SHIZUKU_NAMES, SHOOT_NAMES, SILVA_NAMES, SUB_NAMES, THETA_NAMES, TONPA_NAMES,
  TSERIEDNICH_NAMES, TSUBASA_NAMES, UVOGIN_NAMES, WELFIN_NAMES, WING_NAMES, YOUPI_NAMES,
  ZAZAN_NAMES, ZENO_HXH_NAMES, ZEPILE_NAMES, ZUSHI_NAMES, abenganeCard, allukaCard, amoriCard,
  babimynaCard, baiseCard, baraCard, bashoCard, beansCard, benjaminCard, billCard, binoltCard,
  biscuitCard, bonolenovCard, botobaiCard, buharaCard, cammilaCard, canaryCard, cheadleCard,
  cheetuCard, chrolloCard, coltCard, dalzolleneCard, feitanCard, franklinCard, fugetsuCard,
  genthruCard, geruCard, gingCard, gingaCard, gintaCard, gorinuCard, gotohCard, halkenburgCard,
  hanzoCard, hinrichtCard, hisokaCard, ikalgoCard, illumiCard, kachoCard, kallutoCard, kanzaiCard,
  kastroCard, kikyoCard, killuaCard, kiteCard, knovCard, knuckleCard, komugiCard, kortopiCard,
  kurapicaCard, kurtonCard, leolCard, leorioCard, lightCard, lippoCard, machiCard, meleoronCard,
  menchiCard, meruemCard, millukiCard, mizaistomCard, morauCard, morenaCard, neonCard, neteroCard,
  nobunagaHxhCard, pakunodaCard, palmCard, paristonCard, phinksCard, pitouCard, pokkleCard,
  ponzuCard, poufCard, pyonCard, queenCard, rammotCard, razorCard, rieveltCard, sacchoCard,
  sadasoCard, senritsuCard, shalnarkCard, shizukuCard, shootCard, silvaCard, subCard, thetaCard,
  tonpaCard, tseriednichCard, tsubasaCard, uvoginCard, welfinCard, wingCard, youpiCard, zazanCard,
  zenoHxhCard, zepileCard, zushiCard } from "./hunterhunter";
import { ABE_NAMES, AMANE_NAMES, BATTERA_NAMES, BENDOT_NAMES, BEYOND_NAMES, BIZEFF_NAMES,
  BODORO_NAMES, BROVUDA_NAMES, CLUCK_NAMES, COCCO_NAMES, DIEGOG_NAMES, DONFREECSS_NAMES,
  DWUN_NAMES, ELENA_NAMES, ETA_NAMES, FLUTTER_NAMES, FUKUROU_NAMES, GERETA_NAMES, HIRU_NAMES,
  JOHNESS_NAMES, KOALAANT_NAMES, KON_NAMES, LINSSEN_NAMES, LIST_NAMES, LUZURUS_NAMES, MAHA_NAMES,
  MAJITANI_NAMES, MARAYAM_NAMES, MIMIZU_NAMES, MITOHXH_NAMES, MOMOZE_NAMES, NANIKA_NAMES,
  NICKES_NAMES, NICOLE_NAMES, OITO_NAMES, PEGGY_NAMES, PUHAT_NAMES, SAIYU_NAMES, SALESALE_NAMES,
  SEDOKAN_NAMES, SHIMANO_NAMES, SQUALA_NAMES, TSUBEPPA_NAMES, TSUBONE_NAMES, TYSON_NAMES,
  WOBLE_NAMES, YAMAARASHI_NAMES, YAMAINU_NAMES, YUNJU_NAMES, ZENJI_NAMES, abeCard, amaneCard,
  batteraCard, bendotCard, beyondCard, bizeffCard, bodoroCard, brovudaCard, cluckCard, coccoCard,
  diegogCard, donfreecssCard, dwunCard, elenaCard, etaCard, flutterCard, fukurouCard, geretaCard,
  hiruCard, johnessCard, koalaantCard, konCard, linssenCard, listCard, luzurusCard, mahaCard,
  majitaniCard, marayamCard, mimizuCard, mitohxhCard, momozeCard, nanikaCard, nickesCard,
  nicoleCard, oitoCard, peggyCard, puhatCard, saiyuCard, salesaleCard, sedokanCard, shimanoCard,
  squalaCard, tsubeppaCard, tsuboneCard, tysonCard, wobleCard, yamaarashiCard, yamainuCard,
  yunjuCard, zenjiCard } from "./hunterhunter-add";
import { ALME_NAMES, AOKI_NAMES, BONSHEN_NAMES, CAM_NAMES, CHABO_NAMES, EKO_NAMES, FUSHIBEAR_NAMES,
  FUSHIBIRD_NAMES, FUSHIBOAR_NAMES, FUSHICAT_NAMES, FUSHICRAB_NAMES, FUSHIDEER_NAMES,
  FUSHIDOG_NAMES, FUSHIFISH_NAMES, FUSHIGUGU_NAMES, FUSHIHORSE_NAMES, FUSHIKAHAKU_NAMES,
  FUSHILION_NAMES, FUSHIMARCH_NAMES, FUSHIMOLE_NAMES, FUSHIPARONA_NAMES, FUSHIPIORAN_NAMES,
  FUSHISNAKE_NAMES, FUSHITONARI_NAMES, FUSHI_NAMES, FUUNA_NAMES, GUARDIANS_NAMES, GUGU_NAMES,
  HANNA_NAMES, HAYASE_NAMES, HISAME_NAMES, HYLO_NAMES, ISAKU_NAMES, JOANNE_NAMES, KAHAKU_NAMES,
  KAI_NAMES, KINGRENLIL_NAMES, KNOCKERCORE_NAMES, KNOCKER_NAMES, MARCH_NAMES, MESSAR_NAMES,
  MIA_NAMES, MIMORI_NAMES, MIZUHA_NAMES, OBSERVER_NAMES, ONIGUMA_NAMES, ORB_NAMES, OYAJI_NAMES,
  PARONA_NAMES, PIORAN_NAMES, REEN_NAMES, SANDEL_NAMES, SERA_FUMETSU_NAMES, SHIN_FUMETSU_NAMES,
  TAKUNAHA_NAMES, TODO_NAMES, TONARI_NAMES, UROI_NAMES, YANOMEELDER_NAMES, YUKI_NAMES, almeCard,
  aokiCard, bonshenCard, camCard, chaboCard, ekoCard, fushiCard, fushibearCard, fushibirdCard,
  fushiboarCard, fushicatCard, fushicrabCard, fushideerCard, fushidogCard, fushifishCard,
  fushiguguCard, fushihorseCard, fushikahakuCard, fushilionCard, fushimarchCard, fushimoleCard,
  fushiparonaCard, fushipioranCard, fushisnakeCard, fushitonariCard, fuunaCard, guardiansCard,
  guguCard, hannaCard, hayaseCard, hisameCard, hyloCard, isakuCard, joanneCard, kahakuCard,
  kaiCard, kingrenlilCard, knockerCard, knockercoreCard, marchCard, messarCard, miaCard,
  mimoriCard, mizuhaCard, observerCard, onigumaCard, orbCard, oyajiCard, paronaCard, pioranCard,
  reenCard, sandelCard, seraFumetsuCard, shinFumetsuCard, takunahaCard, todoCard, tonariCard,
  uroiCard, yanomeelderCard, yukiCard } from "./fumetsu";
import { AERITH_NAMES, ALADDIN_NAMES, ALICE_NAMES, ANNA_NAMES, ANSEM_NAMES, AQUA_KH_NAMES,
  AURON_NAMES, AURORA_NAMES, AXEL_NAMES, BARBOSSA_NAMES, BAYMAX_NAMES, BEAST_NAMES, BELLE_NAMES,
  BUZZ_NAMES, CHESHIRE_NAMES, CHIP_NAMES, CID_NAMES, CINDERELLA_NAMES, CLOUD_NAMES, DAISY_NAMES,
  DALE_NAMES, DEMYX_NAMES, DEWEY_NAMES, DONALD_NAMES, ELIZABETH_NAMES, ELSA_NAMES, ERAQUS_NAMES,
  FLYNN_NAMES, FROLLO_NAMES, GENIE_NAMES, GOOFY_NAMES, HADES_NAMES, HERCULES_NAMES, HIRO_KH_NAMES,
  HOOK_NAMES, HUEY_NAMES, JACKSK_NAMES, JACKSPARROW_NAMES, JAFAR_NAMES, JANE_NAMES, JASMINE_NAMES,
  KAIRI_NAMES, KRISTOFF_NAMES, LARXENE_NAMES, LEONKH_NAMES, LEXAEUS_NAMES, LOUIE_NAMES,
  LUXORD_NAMES, MALEFICENT_NAMES, MARLUXIA_NAMES, MEGARA_NAMES, MICKEY_NAMES, MIKE_NAMES,
  MINNIE_NAMES, MOOGLE_NAMES, MULAN_NAMES, MUSHU_NAMES, NAMINE_NAMES, OLAF_NAMES, OOGIE_NAMES,
  PETERPAN_NAMES, PETE_NAMES, PHIL_NAMES, PLUTO_NAMES, RALPH_NAMES, RAPUNZEL_NAMES, REMI_NAMES,
  RIKU_NAMES, ROXAS_NAMES, SAIX_NAMES, SALLY_NAMES, SCAR_NAMES, SCROOGE_NAMES, SELPHIE_NAMES,
  SEPHIROTH_NAMES, SIMBA_NAMES, SNOWWHITE_NAMES, SORA_NAMES, SULLY_NAMES, TARZAN_NAMES,
  TERRA_NAMES, TIDUS_NAMES, TIFA_NAMES, TINKERBELL_NAMES, URSULA_NAMES, VANITAS_NAMES,
  VENTUS_NAMES, VEXEN_NAMES, WAKKA_NAMES, WILL_NAMES, WOODY_NAMES, XALDIN_NAMES, XEANORT_NAMES,
  XEMNAS_NAMES, XIGBAR_NAMES, XION_NAMES, YOUNGX_NAMES, YUFFIE_NAMES, ZACK_NAMES, ZEXION_NAMES,
  aerithCard, aladdinCard, aliceCard, annaCard, ansemCard, aquaKhCard, auronCard, auroraCard,
  axelCard, barbossaCard, baymaxCard, beastCard, belleCard, buzzCard, cheshireCard, chipCard,
  cidCard, cinderellaCard, cloudCard, daisyCard, daleCard, demyxCard, deweyCard, donaldCard,
  elizabethCard, elsaCard, eraqusCard, flynnCard, frolloCard, genieCard, goofyCard, hadesCard,
  herculesCard, hiroKhCard, hookCard, hueyCard, jackskCard, jacksparrowCard, jafarCard, janeCard,
  jasmineCard, kairiCard, kristoffCard, larxeneCard, leonkhCard, lexaeusCard, louieCard,
  luxordCard, maleficentCard, marluxiaCard, megaraCard, mickeyCard, mikeCard, minnieCard,
  moogleCard, mulanCard, mushuCard, namineCard, olafCard, oogieCard, peteCard, peterpanCard,
  philCard, plutoCard, ralphCard, rapunzelCard, remiCard, rikuCard, roxasCard, saixCard, sallyCard,
  scarCard, scroogeCard, selphieCard, sephirothCard, simbaCard, snowwhiteCard, soraCard, sullyCard,
  tarzanCard, terraCard, tidusCard, tifaCard, tinkerbellCard, ursulaCard, vanitasCard, ventusCard,
  vexenCard, wakkaCard, willCard, woodyCard, xaldinCard, xeanortCard, xemnasCard, xigbarCard,
  xionCard, youngxCard, yuffieCard, zackCard, zexionCard } from "./kingdomhearts";
import { AKUMAPUYO_NAMES, AMITY_NAMES, ARURU_NAMES, BAROMETZ_NAMES, CARBUNCLE_NAMES, CHICO_NAMES,
  COCKATRICE_NAMES, DARKARURU_NAMES, DRACOPUYO_NAMES, EKORO_NAMES, FERI_NAMES, FRANKENZ_NAMES,
  HARPY_NAMES, INCUBUS_NAMES, KIKIMORA_NAMES, KLUG_NAMES, LEMURES_NAMES, LULU_NAMES,
  MINOTAUROS_NAMES, NOHOHO_NAMES, ONIONPUYO_NAMES, OSHAREKOUBE_NAMES, PANOTTY_NAMES, POPOI_NAMES,
  RAFFINA_NAMES, RAGNUS_NAMES, RINGOPUYO_NAMES, SASORIMAN_NAMES, SATANPUYO_NAMES, SCHEZO_NAMES,
  SERIRI_NAMES, SIG_NAMES, SKELETONT_NAMES, STRANGEKLUG_NAMES, SUCCUBUS_NAMES, SUKETOUDARA_NAMES,
  TEE_NAMES, WITCHPUYO_NAMES, YUUPUYO_NAMES, ZOUDAIOU_NAMES, akumapuyoCard, amityCard, aruruCard,
  barometzCard, carbuncleCard, chicoCard, cockatriceCard, darkaruruCard, dracopuyoCard, ekoroCard,
  feriCard, frankenzCard, harpyCard, incubusCard, kikimoraCard, klugCard, lemuresCard, luluCard,
  minotaurosCard, nohohoCard, onionpuyoCard, osharekoubeCard, panottyCard, popoiCard, raffinaCard,
  ragnusCard, ringopuyoCard, sasorimanCard, satanpuyoCard, schezoCard, seririCard, sigCard,
  skeletontCard, strangeklugCard, succubusCard, suketoudaraCard, teeCard, witchpuyoCard,
  yuupuyoCard, zoudaiouCard } from "./puyopuyo";
import { BACHIO_NAMES, DONKO_NAMES, DONTYAN_NAMES, HAKASEDON_NAMES, KABUTODON_NAMES, KAMEDON_NAMES,
  KATTYAN_NAMES, KINGYODON_NAMES, KONTA_NAMES, KUWAGATADON_NAMES, MATSURIDON_NAMES, MECADON_NAMES,
  MEIJINDON_NAMES, NINJADON_NAMES, ONIDON_NAMES, ONIGIRIDON_NAMES, OTOHIME_NAMES, PENGINDON_NAMES,
  ROBODON_NAMES, SAKURADON_NAMES, SAMURAIDON_NAMES, SORAMARU_NAMES, SUZUDON_NAMES,
  TAIYAKIDON_NAMES, TAMAKI_NAMES, TENGUDON_NAMES, UNADON_NAMES, WADADON_NAMES, YOMOGIMARU_NAMES,
  YUKIDON_NAMES, bachioCard, donkoCard, dontyanCard, hakasedonCard, kabutodonCard, kamedonCard,
  kattyanCard, kingyodonCard, kontaCard, kuwagatadonCard, matsuridonCard, mecadonCard,
  meijindonCard, ninjadonCard, onidonCard, onigiridonCard, otohimeCard, pengindonCard, robodonCard,
  sakuradonCard, samuraidonCard, soramaruCard, suzudonCard, taiyakidonCard, tamakiCard,
  tengudonCard, unadonCard, wadadonCard, yomogimaruCard, yukidonCard } from "./taiko";
import { AI_NAMES, AYANE_NAMES, EIKO_NAMES, FTUNNEL_NAMES, HJOUSHI_NAMES, KAMISAMA_NAMES,
  KEITARO_NAMES, NINGYOU_NAMES, SAKURAKO_NAMES, SAYO_NAMES, SEIRA_NAMES, SOTSUGYOSEI_NAMES,
  SSCHOOL_NAMES, WATARU_NAMES, YAYOI_NAMES, aiCard, ayaneCard, eikoCard, ftunnelCard, hjoushiCard,
  kamisamaCard, keitaroCard, ningyouCard, sakurakoCard, sayoCard, seiraCard, sotsugyoseiCard,
  sschoolCard, wataruCard, yayoiCard } from "./darkgathering";
import { TSUCHINOKO_NAMES, tsuchinokoCard } from "./yokaiwatch-add";
import { ANGELO_DQ_NAMES, ARCHDEMON_NAMES, ARCHMAGE_NAMES, AVAN_NAMES, BABYPANTHER_NAMES,
  BARAN_NAMES, BATTLEREX_NAMES, BELIAL_NAMES, BIANCA_NAMES, BIGSCORPION_NAMES, BLACKDRAGON_NAMES,
  CAMUS_NAMES, CANNIBOX_NAMES, CHIMERA_NAMES, CROCODINE_NAMES, DAI_NAMES, DARKDRIUM_NAMES,
  DEATHMORE_NAMES, DEBORAH_NAMES, DEMONKNIGHT_NAMES, DHOULMAGUS_NAMES, DQDRAGON_NAMES,
  DQGOLEM_NAMES, DQMAGE_NAMES, DRACKY_NAMES, ERGIOS_NAMES, EVILPRIEST_NAMES, FLAZZARD_NAMES,
  FLORA_NAMES, GEMA_NAMES, GIGANTES_NAMES, GOME_NAMES, GONZ_NAMES, GRACOS_NAMES, GREATDRAGON_NAMES,
  GREIG_NAMES, GRIMNOBLE_NAMES, GYUMEI_NAMES, HADLAR_NAMES, HARGON_NAMES, HELLBATTLER_NAMES,
  HOIMIN_NAMES, HYUNCKEL_NAMES, IBUL_NAMES, JAMI_NAMES, JASPER_NAMES, JESSICA_DQ_NAMES,
  KANDATA_NAMES, KILLBURN_NAMES, KILLERARMOR_NAMES, KILLERMACHINE_NAMES, KILLERPANTHER_NAMES,
  LEONA_NAMES, LEOPOLD_NAMES, MAAM_NAMES, MARCELLO_NAMES, MARTINA_NAMES, MAYA_NAMES,
  METALHUNTER_NAMES, MILDRATH_NAMES, MIMIC_NAMES, MINEA_NAMES, MISTBURN_NAMES, MUDO_NAMES,
  ORC_NAMES, ORGODEMIR_NAMES, OROCHI_NAMES, PAPAS_NAMES, POPP_NAMES, PRINCEK_NAMES, PRINCEL_NAMES,
  PRINCESSA_NAMES, RAB_NAMES, RAGNAR_NAMES, REX_NAMES, RHAPTHORNE_NAMES, ROTO_NAMES, SANCHO_NAMES,
  SATANGENERAL_NAMES, SERENA_NAMES, SIDOH_NAMES, SILVIA_NAMES, SKYDRAGON_NAMES, SOLO_NAMES,
  TABITHA_NAMES, TORNEKO_NAMES, TROLL_NAMES, VEARN_NAMES, VERONICA_NAMES, WANDERINGARMOR_NAMES,
  YANGUS_NAMES, ZABOERA_NAMES, angeloDqCard, archdemonCard, archmageCard, avanCard,
  babypantherCard, baranCard, battlerexCard, belialCard, biancaCard, bigscorpionCard,
  blackdragonCard, camusCard, canniboxCard, chimeraCard, crocodineCard, daiCard, darkdriumCard,
  deathmoreCard, deborahCard, demonknightCard, dhoulmagusCard, dqdragonCard, dqgolemCard,
  dqmageCard, drackyCard, ergiosCard, evilpriestCard, flazzardCard, floraCard, gemaCard,
  gigantesCard, gomeCard, gonzCard, gracosCard, greatdragonCard, greigCard, grimnobleCard,
  gyumeiCard, hadlarCard, hargonCard, hellbattlerCard, hoiminCard, hyunckelCard, ibulCard,
  jamiCard, jasperCard, jessicaDqCard, kandataCard, killburnCard, killerarmorCard,
  killermachineCard, killerpantherCard, leonaCard, leopoldCard, maamCard, marcelloCard,
  martinaCard, mayaCard, metalhunterCard, mildrathCard, mimicCard, mineaCard, mistburnCard,
  mudoCard, orcCard, orgodemirCard, orochiCard, papasCard, poppCard, princekCard, princelCard,
  princessaCard, rabCard, ragnarCard, rexCard, rhapthorneCard, rotoCard, sanchoCard,
  satangeneralCard, serenaCard, sidohCard, silviaCard, skydragonCard, soloCard, tabithaCard,
  tornekoCard, trollCard, vearnCard, veronicaCard, wanderingarmorCard, yangusCard, zaboeraCard } from "./dragonquest-add";
import { ANKO_NAMES, ASHURA_NAMES, ASUMA_NAMES, AYAME_NAMES, CHIYO_NAMES, CHOJI_NAMES,
  CHOJURO_NAMES, CHOMEI_NAMES, CHOUZA_NAMES, DANZO_NAMES, DAN_NAMES, DARUI_NAMES, DEIDARA_NAMES,
  EBISU_NAMES, FUGAKU_NAMES, GAARA_NAMES, GAI_NAMES, GENGETSU_NAMES, GENMA_NARUTO_NAMES,
  GILGAMESHFF_NAMES, GYUKI_NAMES, HAGOROMO_NAMES, HAKU_NAMES, HANABI_NAMES, HANA_NAMES,
  HANZO_NARUTO_NAMES, HASHIRAMA_NAMES, HAYATE_NAMES, HIASHI_NAMES, HIDAN_NAMES, HINATA_NAMES,
  HIRUZEN_NAMES, HOMIKA_NAMES, IBIKI_NAMES, INDRA_NAMES, INOICHI_NAMES, INO_NAMES, IRUKA_NAMES,
  ISOBU_NAMES, ITACHI_NAMES, IZUNA_NAMES, JIRAIYA_NAMES, JUGO_NAMES, KABUTO_NARUTO_NAMES,
  KAGUYA_NAMES, KAKASHI_NAMES, KAKUZU_NAMES, KANKURO_NAMES, KARIN_NARUTO_NAMES, KIBA_NAMES,
  KILLERBEE_NAMES, KISAME_NAMES, KOKUOU_NAMES, KONAN_NAMES, KONOHAMARU_NAMES, KOTATSU_NAMES,
  KURAMA_NARUTO_NAMES, KURENAI_NAMES, KUSHINA_NAMES, LEE_NAMES, MADARA_NAMES, MATATABI_NAMES,
  MEI_NAMES, MINATO_NAMES, MIRAI_NAMES, MITO_NARUTO_NAMES, MOEGI_NAMES, MU_NAMES, NAGATO_NAMES,
  NARUTO_NAMES, NEJI_NAMES, OBITO_NAMES, OROCHIMARU_NAMES, PAIN_NAMES, PAKURA_NAMES, RAIDO_NAMES,
  RAIKAGE_NAMES, RASA_NAMES, SAIKEN_NAMES, SAI_NAMES, SAKURA_NAMES, SASORI_NAMES, SASUKE_NAMES,
  SHIBI_NAMES, SHIKAKU_NAMES, SHIKAMARU_NAMES, SHINO_NAMES, SHISUI_NAMES, SHIZUNE_NAMES,
  SHUKAKU_NAMES, SUIGETSU_NAMES, TEMARI_NAMES, TENTEN_NAMES, TERRYBOGARD_NAMES, TEUCHI_NAMES,
  THIRDRAIKAGE_NAMES, TOBIRAMA_NAMES, TSUNADE_NAMES, UDON_NAMES, YAMATO_NARUTO_NAMES,
  YASHAMARU_NAMES, YUGAO_NAMES, ZABUZA_NAMES, ZETSU_NAMES, ankoCard, ashuraCard, asumaCard,
  ayameCard, chiyoCard, chojiCard, chojuroCard, chomeiCard, chouzaCard, danCard, danzoCard,
  daruiCard, deidaraCard, ebisuCard, fugakuCard, gaaraCard, gaiCard, gengetsuCard, genmaNarutoCard,
  gilgameshffCard, gyukiCard, hagoromoCard, hakuCard, hanaCard, hanabiCard, hanzoNarutoCard,
  hashiramaCard, hayateCard, hiashiCard, hidanCard, hinataCard, hiruzenCard, homikaCard, ibikiCard,
  indraCard, inoCard, inoichiCard, irukaCard, isobuCard, itachiCard, izunaCard, jiraiyaCard,
  jugoCard, kabutoNarutoCard, kaguyaCard, kakashiCard, kakuzuCard, kankuroCard, karinNarutoCard,
  kibaCard, killerbeeCard, kisameCard, kokuouCard, konanCard, konohamaruCard, kotatsuCard,
  kuramaNarutoCard, kurenaiCard, kushinaCard, leeCard, madaraCard, matatabiCard, meiCard,
  minatoCard, miraiCard, mitoNarutoCard, moegiCard, muCard, nagatoCard, narutoCard, nejiCard,
  obitoCard, orochimaruCard, painCard, pakuraCard, raidoCard, raikageCard, rasaCard, saiCard,
  saikenCard, sakuraCard, sasoriCard, sasukeCard, shibiCard, shikakuCard, shikamaruCard, shinoCard,
  shisuiCard, shizuneCard, shukakuCard, suigetsuCard, temariCard, tentenCard, terrybogardCard,
  teuchiCard, thirdraikageCard, tobiramaCard, tsunadeCard, udonCard, yamatoNarutoCard,
  yashamaruCard, yugaoCard, zabuzaCard, zetsuCard } from "./naruto";
import { AKKUN_NAMES, ANGRY_NAMES, BAJI_NAMES, CHIFUYU_NAMES, DRAKEN_NAMES, EMMA_NAMES,
  HAKKAI_NAMES, HANMA_NAMES, HINA_TR_NAMES, INUPI_NAMES, IZANA_NAMES, KAKUCHO_NAMES,
  KAZUTORA_NAMES, KISAKI_NAMES, KOKO_NAMES, MIKEY_NAMES, MITSUYA_NAMES, MOCCHI_NAMES, MUCHO_NAMES,
  NAOTO_NAMES, PAHCHIN_NAMES, PEHYAN_NAMES, RAN_NAMES, RINDO_NAMES, SHINICHIRO_NAMES,
  SHION_TR_NAMES, SMILEY_NAMES, TAIJU_TR_NAMES, TAKEMICHI_NAMES, YUZUHA_NAMES, akkunCard,
  angryCard, bajiCard, chifuyuCard, drakenCard, emmaCard, hakkaiCard, hanmaCard, hinaTrCard,
  inupiCard, izanaCard, kakuchoCard, kazutoraCard, kisakiCard, kokoCard, mikeyCard, mitsuyaCard,
  mocchiCard, muchoCard, naotoCard, pahchinCard, pehyanCard, ranCard, rindoCard, shinichiroCard,
  shionTrCard, smileyCard, taijuTrCard, takemichiCard, yuzuhaCard } from "./tokyorevengers";
import { ACNOLOGIA_NAMES, ADAM_NAMES, AISHA_NAMES, ALBERT_NAMES, ALEK_NAMES, ALICIA_NAMES,
  ALMANFI_NAMES, ALPHYSDR_NAMES, ANDREW_NAMES, ANNAPN_NAMES, ANONOKATA_NAMES, AQUARIUS_NAMES,
  ARIEL_NAMES, ARS_NAMES, ASGOREDR_NAMES, ATLASH_NAMES, ATOFE_NAMES, AUGUST_NAMES, AULTCRAY_NAMES,
  AYSHE_NAMES, AZEAL_NAMES, BADIGADI_NAMES, BARBARA_NAMES, BAYON_NAMES, BENEDIKTE_NAMES,
  BERDLY_NAMES, BISONHB_NAMES, BRANDISH_NAMES, CANA_NAMES, CAROL_NAMES, CHARLE_NAMES,
  CHEFGOLD_NAMES, CHERIA_NAMES, CHRIS_NAMES, CISLO_NAMES, CLIFF_NAMES, COBRA_NAMES, CONNIE_NAMES,
  DAMDIN_NAMES, DARIUS_NAMES, DARKGOLD_NAMES, DESS_NAMES, DIMARIA_NAMES, DOCTORMONEY_NAMES,
  DOMINATOR_NAMES, DOMINIC_NAMES, DOMINIONDOLLAR_NAMES, DONPN_NAMES, DOZZA_NAMES,
  DRAGONBANKER_NAMES, ECLAIR_NAMES, ELENA_SH_NAMES, ELFMAN_NAMES, ELINALISE_NAMES, ELNINA_NAMES,
  EMMA_PN_NAMES, ENTERGOLD_NAMES, ERHARD_NAMES, ERIS_NAMES, ERZA_NAMES, ETHNOBALT_NAMES,
  FILO_NAMES, FITORIA_NAMES, FOHL_NAMES, FROSCH_NAMES, FUKUTA_NAMES, GAELION_NAMES, GAJEEL_NAMES,
  GAL_NAMES, GERSON_NAMES, GHISLAINE_NAMES, GILDARTS_NAMES, GILDA_NAMES, GILLIAN_NAMES,
  GIRAN_NAMES, GLASS_NAMES, GODSERENA_NAMES, GRANDEENEY_NAMES, GRAVEL_NAMES, GRAY_NAMES,
  HADES_FT_NAMES, HAPPY_NAMES, HATHY_NAMES, HAYATO_NAMES, HELENA_NAMES, HILDA_NAMES,
  HITOGAMI_NAMES, ICHIYA_NAMES, IGNEEL_NAMES, IMIYA_NAMES, INVEL_NAMES, IRENE_NAMES,
  ISABELLA_NAMES, ISOLTE_NAMES, ITSUKI_NAMES, JACKAL_NAMES, JAMES_NAMES, JELLAL_NAMES,
  JEMIMA_NAMES, JEVIL_NAMES, JIGSAW_NAMES, JINO_NAMES, JIN_NAMES, JULIE_NAMES, JUSTICEHB_NAMES,
  JUVIA_NAMES, KAITO_NAMES, KAZUKO_NAMES, KEEL_NAMES, KINGDR_NAMES, KISHIRIKA_NAMES, KIZUNA_NAMES,
  KNIGHTDR_NAMES, KRIS_NAMES, KRONE_NAMES, KYOKA_NAMES, KYO_NAMES, LANCER_NAMES, LANINO_NAMES,
  LANNION_NAMES, LAPLACE_NAMES, LARA_NAMES, LARCADE_NAMES, LARC_NAMES, LAXUS_NAMES, LECTOR_NAMES,
  LEGRAVALIMA_NAMES, LEVY_NAMES, LEWIS_NAMES, LILIA_NAMES, LILY_NAMES, LINIA_NAMES, LISANNA_NAMES,
  LOKE_NAMES, LUCAS_NAMES, LUCE_NAMES, LUCY_FT_NAMES, LUCY_MT_NAMES, LUKE_NAMES, LYON_NAMES,
  MAGICSTAR_NAMES, MAKAROV_NAMES, MALTY_NAMES, MARDE_NAMES, MARK_NAMES, MAVIS_NAMES, MEDIA_NAMES,
  MELTY_NAMES, MEREDY_NAMES, METALLICANA_NAMES, MIDNIGHT_NAMES, MIMIR_NAMES, MINERVA_FT_NAMES,
  MINITONA_NAMES, MIRAJANE_NAMES, MIRELLIA_NAMES, MONEYGHOST_NAMES, MONEYGOD_NAMES, MOTOYASU_NAMES,
  MUJIKA_NAMES, MURAMASA_NAMES, MYSTOGAN_NAMES, NAGARE_NAMES, NANAHOSHI_NAMES, NAOFUMI_NAMES,
  NATSU_NAMES, NAT_NAMES, NIGEL_NAMES, NINA_NAMES, NOELLE_DR_NAMES, NORMAN_NAMES, NORN_NAMES,
  NOUMA_NAMES, NOUS_NAMES, OLIVER_NAMES, ORSTED_NAMES, OST_NAMES, PALVUS_NAMES, PAPYDR_NAMES,
  PATRICE_NAMES, PAULA_NAMES, PAUL_NAMES, PAX_NAMES, PERUGIUS_NAMES, PETER_NAMES, PHILIP_NAMES,
  PHIL_PN_NAMES, PILEMON_NAMES, PIRATESGOLD_NAMES, PORLYUSICA_NAMES, PUPO_NAMES, PURSENA_NAMES,
  QUEENDR_NAMES, QUEENROSE_NAMES, RALSEI_NAMES, RAPHTALIA_NAMES, RATO_NAMES, RAY_NAMES,
  REIDA_NAMES, REIKI_NAMES, REN_NAMES, RISHIA_NAMES, ROGUE_NAMES, ROKARI_NAMES, ROKUTA_NAMES,
  ROMINA_NAMES, ROSSI_NAMES, ROUXLS_NAMES, ROXY_NAMES, ROX_NAMES, RUDEUS_NAMES, RUDINN_NAMES,
  RUDY_NAMES, RUIJERD_NAMES, SADINA_NAMES, SAIN_NAMES, SAKURAHB_NAMES, SAMURAIBLUE_NAMES,
  SANDY_NAMES, SANSDR_NAMES, SARAH_NAMES, SARAMT_NAMES, SAUROS_NAMES, SEAM_NAMES, SENHB_NAMES,
  SHELLY_NAMES, SHINOBIHB_NAMES, SILVER_NAMES, SLAVE_NAMES, SMEE_NAMES, SONJU_NAMES, SONYA_NAMES,
  SORANO_NAMES, SPACEHERO_NAMES, SPAMTON_NAMES, STING_NAMES, SUSIE_NAMES, SUZANNE_NAMES,
  SWATCH_NAMES, SYLPHY_NAMES, SYLVARIL_NAMES, TAKT_NAMES, TALHAND_NAMES, TASQUE_NAMES,
  TAURUS_NAMES, TEMMIE_NAMES, TENNA_NAMES, THEO_NAMES, THERIS_NAMES, THOMA_NAMES, TIGERHERO_NAMES,
  TIMOTHY_NAMES, TORIELDR_NAMES, ULTEAR_NAMES, UL_NAMES, UNDYDR_NAMES, VINCENT_NAMES, VIOLET_NAMES,
  VIRGO_NAMES, WENDY_NAMES, WESTERNKID_NAMES, WITSU_NAMES, WYNDIA_NAMES, YOMOGI_NAMES,
  YUKINO_NAMES, YUUGO_NAMES, YVERK_NAMES, YVETTE_NAMES, ZACKPN_NAMES, ZANOBA_NAMES, ZAZIE_NAMES,
  ZENITH_NAMES, ZENZEN_NAMES, ZEREF_NAMES, acnologiaCard, adamCard, aishaCard, albertCard,
  alekCard, aliciaCard, alphysDrCard, alumanfiCard, andrewCard, annaPnCard, anonokataCard,
  aquariusCard, arielCard, arsCard, asgoreDrCard, atlaCard, atofeCard, augustCard, aultcrayCard,
  aysheCard, azealCard, badigadiCard, barbaraCard, bayonCard, benedikteCard, berdlyCard,
  bisonhbCard, brandishCard, canaCard, carolCard, charleCard, chefgoldCard, cheriaCard, chrisCard,
  cisloCard, cliffCard, cobraFtCard, connieCard, damdinCard, dariusCard, darkgoldCard, dessCard,
  dimariaCard, doctormoneyCard, dominatorCard, dominicCard, dominiondollarCard, donPnCard,
  dozzaCard, dragonbankerCard, eclairCard, elenaShCard, elfmanCard, elinaliseCard, elninaCard,
  emmaPnCard, entergoldCard, erhardCard, erisCard, erzaCard, ethnobaltCard, filoCard, fitoriaCard,
  fohlCard, froschCard, fukutaCard, gaelionCard, gajeelCard, galCard, gersonCard, ghislaineCard,
  gildaCard, gildartsCard, gillianCard, giranCard, glassCard, godserenaCard, grandeeneyCard,
  gravelCard, grayCard, hadesFtCard, happyCard, hathyCard, hayatoPnCard, helenaCard, hildaCard,
  hitogamiCard, ichiyaCard, igneelCard, imiyaCard, invelCard, ireneCard, isabellaCard, isolteCard,
  itsukiCard, jackalFtCard, jamesCard, jellalCard, jemimaCard, jevilCard, jigsawCard, jinCard,
  jinoCard, julieCard, justicehbCard, juviaCard, kaitoCard, kazukoCard, keelCard, kingDrCard,
  kishirikaCard, kizunaCard, knightDrCard, krisCard, kroneCard, kyoCard, kyokaCard, lancerCard,
  laninoCard, lannionCard, laplaceCard, laraCard, larcCard, larcadeCard, laxusCard, lectorCard,
  legravalimaCard, levyCard, lewisCard, liliaCard, lilyCard, liniaCard, lisannaCard, lokeCard,
  lucasCard, lucePnCard, lucyFtCard, lucyMtCard, lukeCard, lyonCard, magicstarCard, makarovCard,
  maltyCard, mardeCard, markPnCard, mavisCard, mediaShCard, meltyCard, meredyCard, metallicanaCard,
  midnightCard, mimirCard, minervaFtCard, minitonaCard, mirajaneCard, mirelliaCard, moneyghostCard,
  moneygodCard, motoyasuCard, mujikaCard, muramasaCard, mystoganCard, nagareCard, nanahoshiCard,
  naofumiCard, natCard, natsuCard, nigelCard, ninaCard, noelleDrCard, normanCard, nornCard,
  noumaCard, nousCard, oliverCard, orstedCard, ostCard, palvusCard, papyDrCard, patriceCard,
  paulCard, paulaCard, paxCard, perugiusCard, peterCard, philPnCard, philipCard, pilemonCard,
  piratesgoldCard, porlyusicaCard, pupoCard, pursenaCard, queenDrCard, queenroseCard, ralseiCard,
  raphtaliaCard, ratoCard, rayCard, reidaCard, reikiCard, renCard, rishiaCard, rogueCard,
  rokariCard, rokutaCard, rominaCard, rossiCard, rouxlsCard, roxCard, roxyCard, rudeusCard,
  rudinnCard, rudyCard, ruijerdCard, sadinaCard, sainCard, sakurahbCard, samuraiblueCard,
  sandyCard, sansDrCard, saraMtCard, sarahCard, saurosCard, seamCard, senhbCard, shellyCard,
  shinobihbCard, silverCard, slaveCard, smeeCard, sonjuCard, sonyaCard, soranoCard, spaceheroCard,
  spamtonCard, stingCard, susieCard, suzanneCard, swatchCard, sylphyCard, sylvarilCard, taktCard,
  talhandCard, tasqueCard, taurusFtCard, temmieCard, tennaCard, theoCard, therisCard, thomaCard,
  tigerheroCard, timothyCard, torielDrCard, ulCard, ultearCard, undyDrCard, vincentCard,
  violetCard, virgoCard, weltoCard, wendyCard, westernkidCard, wyndiaCard, yomogiCard, yukinoCard,
  yuugoCard, yverkCard, yvetteCard, zackPnCard, zanobaCard, zazieCard, zenithCard, zenzenCard,
  zerefCard } from "./fixed-cards-5";
import { generateNewBatchCard } from "./fixed-cards-6";
import { generateNewBatch2Card, generateNewBatch3Card } from "./fixed-cards-7";
import { generateDMBatchCard, generateFFBatchCard, generateGHBatchCard, generateGSBatchCard,
  generateGensuiBatchCard, generateHNBatchCard, generateIYBatchCard, generateMIABatchCard,
  generateMMBatchCard, generateNYBatchCard, generateSFBatchCard, generateTABatchCard } from "./series-defs";
import { generateBKBatchCard, generateBRBatchCard, generateBTBatchCard, generateDRBatchCard,
  generateHGBatchCard, generateHKBatchCard, generateHWBatchCard, generateJRBatchCard,
  generateKNBatchCard, generateMPBatchCard, generateNJBatchCard, generateOTBatchCard,
  generateOWBatchCard, generateRKBatchCard, generateSHBatchCard, generateSKBatchCard,
  generateSTBatchCard, generateVLBatchCard, generateWJBatchCard } from "./series-defs-2";
import { generateACCard, generateDACard, generateDNBatchCard, generateEXCard, generateFMBatchCard,
  generateGMBatchCard, generateGTCard, generateKJCard, generateKSBatchCard, generateMNCard,
  generateNBCard, generateSAOBatchCard, generateSMCard, generateTNCard, generateTSBatchCard,
  generateUDCard, generateWTBatchCard, generateYCBatchCard } from "./series-defs-3";
import { generateAPBatchCard, generateAUBatchCard, generateCMBatchCard, generateDRABatchCard,
  generateFNBatchCard, generatePKBatchCard, generatePk2BatchCard, generateSBBatchCard,
  generateSIHBatchCard, generateSZBatchCard, generateTL2BatchCard, generateTLBatchCard,
  generateYKBatchCard } from "./series-defs-4";
import { generateCTBatchCard, generateGBBatchCard, generateGb2BatchCard, generateMTBatchCard,
  generateMWBatchCard, generatePk3BatchCard, generatePk4BatchCard, generateSVBatchCard,
  generateSoulsBatchCard, generateTgBatchCard } from "./series-defs-5";
import { generateHokBatchCard, generateKnmBatchCard, generateMcd2BatchCard, generateMcdBatchCard,
  generateSCPBatchCard, generateScp2BatchCard, generateScp3BatchCard, generateScp4BatchCard,
  generateSv10BatchCard, generateSv11BatchCard, generateSv12BatchCard, generateSv2BatchCard,
  generateSv3BatchCard, generateSv4BatchCard, generateSv5BatchCard, generateSv6BatchCard,
  generateSv7BatchCard, generateSv8BatchCard, generateSv9BatchCard } from "./series-defs-6";
import { generateGtaBatchCard, generateMhaBatchCard, generateMst2BatchCard, generateMstBatchCard,
  generateNrt2BatchCard, generateNrtBatchCard } from "./series-defs-7";
import { generateFrierenBatchCard, generateJJKBatchCard, generateNcbBatchCard,
  generatePzd2BatchCard, generatePzdBatchCard, generateSsBatchCard, generateYyhBatchCard,
  generateZeldaBatchCard } from "./series-defs-8";
import { generateDqmBatchCard, generateKirbyBatchCard1, generateKirbyBatchCard2,
  generateMameBatchCard, generateMarioBatchCard1, generateMarioBatchCard2,
  generateMonsterHunterBatchCard1, generateMonsterHunterBatchCard2, generateMtfBatchCard1,
  generateMtfBatchCard2, generatePokeHumanBatchCard, generateSmtBatchCard, generateSmtBatchCard2,
  generateSmtBatchCard3, generateSmtBatchCard4, generateSmtBatchCard5, generateWitcherBatchCard1 } from "./series-defs-9";

export function generateSeriesBatchCard(name) {
  const ffCardResult = generateFFBatchCard(name);
  if (ffCardResult)
    return ffCardResult;
  const iyCardResult = generateIYBatchCard(name);
  if (iyCardResult)
    return iyCardResult;
  const gensuiCardResult = generateGensuiBatchCard(name);
  if (gensuiCardResult)
    return gensuiCardResult;
  const taCardResult = generateTABatchCard(name);
  if (taCardResult)
    return taCardResult;
  const miaCardResult = generateMIABatchCard(name);
  if (miaCardResult)
    return miaCardResult;
  const gsCardResult = generateGSBatchCard(name);
  if (gsCardResult)
    return gsCardResult;
  const drCardResult = generateDRBatchCard(name);
  if (drCardResult)
    return drCardResult;
  const ghCardResult = generateGHBatchCard(name);
  if (ghCardResult)
    return ghCardResult;
  const mmCardResult = generateMMBatchCard(name);
  if (mmCardResult)
    return mmCardResult;
  const nyCardResult = generateNYBatchCard(name);
  if (nyCardResult)
    return nyCardResult;
  const sfCardResult = generateSFBatchCard(name);
  if (sfCardResult)
    return sfCardResult;
  const hnCardResult = generateHNBatchCard(name);
  if (hnCardResult)
    return hnCardResult;
  const dmCardResult = generateDMBatchCard(name);
  if (dmCardResult)
    return dmCardResult;
  const bkCardResult = generateBKBatchCard(name);
  if (bkCardResult)
    return bkCardResult;
  const owCardResult = generateOWBatchCard(name);
  if (owCardResult)
    return owCardResult;
  const vlCardResult = generateVLBatchCard(name);
  if (vlCardResult)
    return vlCardResult;
  const ykCardResult = generateYKBatchCard(name);
  if (ykCardResult)
    return ykCardResult;
  const tlCardResult = generateTLBatchCard(name);
  if (tlCardResult)
    return tlCardResult;
  const tl2CardResult = generateTL2BatchCard(name);
  if (tl2CardResult)
    return tl2CardResult;
  const sihCardResult = generateSIHBatchCard(name);
  if (sihCardResult)
    return sihCardResult;
  const auCardResult = generateAUBatchCard(name);
  if (auCardResult)
    return auCardResult;
  const fnCardResult = generateFNBatchCard(name);
  if (fnCardResult)
    return fnCardResult;
  const sbCardResult = generateSBBatchCard(name);
  if (sbCardResult)
    return sbCardResult;
  const apCardResult = generateAPBatchCard(name);
  if (apCardResult)
    return apCardResult;
  const pkCardResult = generatePKBatchCard(name);
  if (pkCardResult)
    return pkCardResult;
  const pk2CardResult = generatePk2BatchCard(name);
  if (pk2CardResult)
    return pk2CardResult;
  const pk3CardResult = generatePk3BatchCard(name);
  if (pk3CardResult)
    return pk3CardResult;
  const pk4CardResult = generatePk4BatchCard(name);
  if (pk4CardResult)
    return pk4CardResult;
  const tgCardResult = generateTgBatchCard(name);
  if (tgCardResult)
    return tgCardResult;
  const soulsCardResult = generateSoulsBatchCard(name);
  if (soulsCardResult)
    return soulsCardResult;
  const ctCardResult = generateCTBatchCard(name);
  if (ctCardResult)
    return ctCardResult;
  const mwCardResult = generateMWBatchCard(name);
  if (mwCardResult)
    return mwCardResult;
  const mtCardResult = generateMTBatchCard(name);
  if (mtCardResult)
    return mtCardResult;
  const gbCardResult = generateGBBatchCard(name);
  if (gbCardResult)
    return gbCardResult;
  const svCardResult = generateSVBatchCard(name);
  if (svCardResult)
    return svCardResult;
  const scpCardResult = generateSCPBatchCard(name);
  if (scpCardResult)
    return scpCardResult;
  const scp2CardResult = generateScp2BatchCard(name);
  if (scp2CardResult)
    return scp2CardResult;
  const scp3CardResult = generateScp3BatchCard(name);
  if (scp3CardResult)
    return scp3CardResult;
  const scp4CardResult = generateScp4BatchCard(name);
  if (scp4CardResult)
    return scp4CardResult;
  const hokCardResult = generateHokBatchCard(name);
  if (hokCardResult)
    return hokCardResult;
  const knmCardResult = generateKnmBatchCard(name);
  if (knmCardResult)
    return knmCardResult;
  const mcdCardResult = generateMcdBatchCard(name);
  if (mcdCardResult)
    return mcdCardResult;
  const mcd2CardResult = generateMcd2BatchCard(name);
  if (mcd2CardResult)
    return mcd2CardResult;
  const gtaCardResult = generateGtaBatchCard(name);
  if (gtaCardResult)
    return gtaCardResult;
  const nrtCardResult = generateNrtBatchCard(name);
  if (nrtCardResult)
    return nrtCardResult;
  const nrt2CardResult = generateNrt2BatchCard(name);
  if (nrt2CardResult)
    return nrt2CardResult;
  const mstCardResult = generateMstBatchCard(name);
  if (mstCardResult)
    return mstCardResult;
  const mst2CardResult = generateMst2BatchCard(name);
  if (mst2CardResult)
    return mst2CardResult;
  const mhaCardResult = generateMhaBatchCard(name);
  if (mhaCardResult)
    return mhaCardResult;
  const pzdCardResult = generatePzdBatchCard(name);
  if (pzdCardResult)
    return pzdCardResult;
  const pzd2CardResult = generatePzd2BatchCard(name);
  if (pzd2CardResult)
    return pzd2CardResult;
  const gb2CardResult = generateGb2BatchCard(name);
  if (gb2CardResult)
    return gb2CardResult;
  const sv2CardResult = generateSv2BatchCard(name);
  if (sv2CardResult)
    return sv2CardResult;
  const sv3CardResult = generateSv3BatchCard(name);
  if (sv3CardResult)
    return sv3CardResult;
  const sv4CardResult = generateSv4BatchCard(name);
  if (sv4CardResult)
    return sv4CardResult;
  const sv5CardResult = generateSv5BatchCard(name);
  if (sv5CardResult)
    return sv5CardResult;
  const sv6CardResult = generateSv6BatchCard(name);
  if (sv6CardResult)
    return sv6CardResult;
  const sv7CardResult = generateSv7BatchCard(name);
  if (sv7CardResult)
    return sv7CardResult;
  const sv8CardResult = generateSv8BatchCard(name);
  if (sv8CardResult)
    return sv8CardResult;
  const sv9CardResult = generateSv9BatchCard(name);
  if (sv9CardResult)
    return sv9CardResult;
  const sv10CardResult = generateSv10BatchCard(name);
  if (sv10CardResult)
    return sv10CardResult;
  const sv11CardResult = generateSv11BatchCard(name);
  if (sv11CardResult)
    return sv11CardResult;
  const sv12CardResult = generateSv12BatchCard(name);
  if (sv12CardResult)
    return sv12CardResult;
  const jjkCardResult = generateJJKBatchCard(name);
  if (jjkCardResult)
    return jjkCardResult;
  const yyhCardResult = generateYyhBatchCard(name);
  if (yyhCardResult)
    return yyhCardResult;
  const ssCardResult = generateSsBatchCard(name);
  if (ssCardResult)
    return ssCardResult;
  const ncbCardResult = generateNcbBatchCard(name);
  if (ncbCardResult)
    return ncbCardResult;
  const zeldaCardResult = generateZeldaBatchCard(name);
  if (zeldaCardResult)
    return zeldaCardResult;
  const frierenCardResult = generateFrierenBatchCard(name);
  if (frierenCardResult)
    return frierenCardResult;
  const pokeHumanCardResult = generatePokeHumanBatchCard(name);
  if (pokeHumanCardResult)
    return pokeHumanCardResult;
  const smtCardResult = generateSmtBatchCard(name);
  if (smtCardResult)
    return smtCardResult;
  const smt2CardResult = generateSmtBatchCard2(name);
  if (smt2CardResult)
    return smt2CardResult;
  const smt3CardResult = generateSmtBatchCard3(name);
  if (smt3CardResult)
    return smt3CardResult;
  const smt4CardResult = generateSmtBatchCard4(name);
  if (smt4CardResult)
    return smt4CardResult;
  const smt5CardResult = generateSmtBatchCard5(name);
  if (smt5CardResult)
    return smt5CardResult;
  const mtf1CardResult = generateMtfBatchCard1(name);
  if (mtf1CardResult)
    return mtf1CardResult;
  const mtf2CardResult = generateMtfBatchCard2(name);
  if (mtf2CardResult)
    return mtf2CardResult;
  const kb1CardResult = generateKirbyBatchCard1(name);
  if (kb1CardResult)
    return kb1CardResult;
  const kb2CardResult = generateKirbyBatchCard2(name);
  if (kb2CardResult)
    return kb2CardResult;
  const mr1CardResult = generateMarioBatchCard1(name);
  if (mr1CardResult)
    return mr1CardResult;
  const mr2CardResult = generateMarioBatchCard2(name);
  if (mr2CardResult)
    return mr2CardResult;
  const mh1CardResult = generateMonsterHunterBatchCard1(name);
  if (mh1CardResult)
    return mh1CardResult;
  const mh2CardResult = generateMonsterHunterBatchCard2(name);
  if (mh2CardResult)
    return mh2CardResult;
  const wt1CardResult = generateWitcherBatchCard1(name);
  if (wt1CardResult)
    return wt1CardResult;
  const mameCardResult = generateMameBatchCard(name);
  if (mameCardResult)
    return mameCardResult;
  const dqmCardResult = generateDqmBatchCard(name);
  if (dqmCardResult)
    return dqmCardResult;
  const hgCardResult = generateHGBatchCard(name);
  if (hgCardResult)
    return hgCardResult;
  const stCardResult = generateSTBatchCard(name);
  if (stCardResult)
    return stCardResult;
  const otCardResult = generateOTBatchCard(name);
  if (otCardResult)
    return otCardResult;
  const btCardResult = generateBTBatchCard(name);
  if (btCardResult)
    return btCardResult;
  const njCardResult = generateNJBatchCard(name);
  if (njCardResult)
    return njCardResult;
  const hkCardResult = generateHKBatchCard(name);
  if (hkCardResult)
    return hkCardResult;
  const knCardResult = generateKNBatchCard(name);
  if (knCardResult)
    return knCardResult;
  const wjCardResult = generateWJBatchCard(name);
  if (wjCardResult)
    return wjCardResult;
  const skCardResult = generateSKBatchCard(name);
  if (skCardResult)
    return skCardResult;
  const jrCardResult = generateJRBatchCard(name);
  if (jrCardResult)
    return jrCardResult;
  const hwCardResult = generateHWBatchCard(name);
  if (hwCardResult)
    return hwCardResult;
  const brCardResult = generateBRBatchCard(name);
  if (brCardResult)
    return brCardResult;
  const shCardResult = generateSHBatchCard(name);
  if (shCardResult)
    return shCardResult;
  const mpCardResult = generateMPBatchCard(name);
  if (mpCardResult)
    return mpCardResult;
  const wtCardResult = generateWTBatchCard(name);
  if (wtCardResult)
    return wtCardResult;
  const saoCardResult = generateSAOBatchCard(name);
  if (saoCardResult)
    return saoCardResult;
  const fmCardResult = generateFMBatchCard(name);
  if (fmCardResult)
    return fmCardResult;
  const dnCardResult = generateDNBatchCard(name);
  if (dnCardResult)
    return dnCardResult;
  const tsCardResult = generateTSBatchCard(name);
  if (tsCardResult)
    return tsCardResult;
  const ycCardResult = generateYCBatchCard(name);
  if (ycCardResult)
    return ycCardResult;
  const ksCardResult = generateKSBatchCard(name);
  if (ksCardResult)
    return ksCardResult;
  const gmCardResult = generateGMBatchCard(name);
  if (gmCardResult)
    return gmCardResult;
  const udCardResult = generateUDCard(name);
  if (udCardResult)
    return udCardResult;
  const exCardResult = generateEXCard(name);
  if (exCardResult)
    return exCardResult;
  const mnCardResult = generateMNCard(name);
  if (mnCardResult)
    return mnCardResult;
  const tnCardResult = generateTNCard(name);
  if (tnCardResult)
    return tnCardResult;
  const kjCardResult = generateKJCard(name);
  if (kjCardResult)
    return kjCardResult;
  const gtCardResult = generateGTCard(name);
  if (gtCardResult)
    return gtCardResult;
  const acCardResult = generateACCard(name);
  if (acCardResult)
    return acCardResult;
  const smCardResult = generateSMCard(name);
  if (smCardResult)
    return smCardResult;
  const nbCardResult = generateNBCard(name);
  if (nbCardResult)
    return nbCardResult;
  const daCardResult = generateDACard(name);
  if (daCardResult)
    return daCardResult;
  const szCardResult = generateSZBatchCard(name);
  if (szCardResult)
    return szCardResult;
  const cmCardResult = generateCMBatchCard(name);
  if (cmCardResult)
    return cmCardResult;
  const draCardResult = generateDRABatchCard(name);
  if (draCardResult)
    return draCardResult;
  const rkCardResult = generateRKBatchCard(name);
  if (rkCardResult)
    return rkCardResult;
  const newBatchCard = generateNewBatchCard(name);
  if (newBatchCard)
    return newBatchCard;
  const newBatch2Card = generateNewBatch2Card(name);
  if (newBatch2Card)
    return newBatch2Card;
  const newBatch3Card = generateNewBatch3Card(name);
  if (newBatch3Card)
    return newBatch3Card;
  if (ARURU_NAMES.includes(name))
    return aruruCard(name);
  if (AMITY_NAMES.includes(name))
    return amityCard(name);
  if (RINGOPUYO_NAMES.includes(name))
    return ringopuyoCard(name);
  if (DRACOPUYO_NAMES.includes(name))
    return dracopuyoCard(name);
  if (SCHEZO_NAMES.includes(name))
    return schezoCard(name);
  if (LULU_NAMES.includes(name))
    return luluCard(name);
  if (SATANPUYO_NAMES.includes(name))
    return satanpuyoCard(name);
  if (CARBUNCLE_NAMES.includes(name))
    return carbuncleCard(name);
  if (RAGNUS_NAMES.includes(name))
    return ragnusCard(name);
  if (WITCHPUYO_NAMES.includes(name))
    return witchpuyoCard(name);
  if (SERIRI_NAMES.includes(name))
    return seririCard(name);
  if (HARPY_NAMES.includes(name))
    return harpyCard(name);
  if (SKELETONT_NAMES.includes(name))
    return skeletontCard(name);
  if (SUKETOUDARA_NAMES.includes(name))
    return suketoudaraCard(name);
  if (MINOTAUROS_NAMES.includes(name))
    return minotaurosCard(name);
  if (KIKIMORA_NAMES.includes(name))
    return kikimoraCard(name);
  if (CHICO_NAMES.includes(name))
    return chicoCard(name);
  if (NOHOHO_NAMES.includes(name))
    return nohohoCard(name);
  if (PANOTTY_NAMES.includes(name))
    return panottyCard(name);
  if (ZOUDAIOU_NAMES.includes(name))
    return zoudaiouCard(name);
  if (AKUMAPUYO_NAMES.includes(name))
    return akumapuyoCard(name);
  if (INCUBUS_NAMES.includes(name))
    return incubusCard(name);
  if (OSHAREKOUBE_NAMES.includes(name))
    return osharekoubeCard(name);
  if (SASORIMAN_NAMES.includes(name))
    return sasorimanCard(name);
  if (BAROMETZ_NAMES.includes(name))
    return barometzCard(name);
  if (FRANKENZ_NAMES.includes(name))
    return frankenzCard(name);
  if (COCKATRICE_NAMES.includes(name))
    return cockatriceCard(name);
  if (FERI_NAMES.includes(name))
    return feriCard(name);
  if (LEMURES_NAMES.includes(name))
    return lemuresCard(name);
  if (SIG_NAMES.includes(name))
    return sigCard(name);
  if (KLUG_NAMES.includes(name))
    return klugCard(name);
  if (RAFFINA_NAMES.includes(name))
    return raffinaCard(name);
  if (YUUPUYO_NAMES.includes(name))
    return yuupuyoCard(name);
  if (TEE_NAMES.includes(name))
    return teeCard(name);
  if (EKORO_NAMES.includes(name))
    return ekoroCard(name);
  if (DARKARURU_NAMES.includes(name))
    return darkaruruCard(name);
  if (POPOI_NAMES.includes(name))
    return popoiCard(name);
  if (STRANGEKLUG_NAMES.includes(name))
    return strangeklugCard(name);
  if (ONIONPUYO_NAMES.includes(name))
    return onionpuyoCard(name);
  if (SUCCUBUS_NAMES.includes(name))
    return succubusCard(name);
  if (DONTYAN_NAMES.includes(name))
    return dontyanCard(name);
  if (KATTYAN_NAMES.includes(name))
    return kattyanCard(name);
  if (WADADON_NAMES.includes(name))
    return wadadonCard(name);
  if (DONKO_NAMES.includes(name))
    return donkoCard(name);
  if (YOMOGIMARU_NAMES.includes(name))
    return yomogimaruCard(name);
  if (SUZUDON_NAMES.includes(name))
    return suzudonCard(name);
  if (KONTA_NAMES.includes(name))
    return kontaCard(name);
  if (TAMAKI_NAMES.includes(name))
    return tamakiCard(name);
  if (SORAMARU_NAMES.includes(name))
    return soramaruCard(name);
  if (OTOHIME_NAMES.includes(name))
    return otohimeCard(name);
  if (ROBODON_NAMES.includes(name))
    return robodonCard(name);
  if (MECADON_NAMES.includes(name))
    return mecadonCard(name);
  if (HAKASEDON_NAMES.includes(name))
    return hakasedonCard(name);
  if (NINJADON_NAMES.includes(name))
    return ninjadonCard(name);
  if (SAMURAIDON_NAMES.includes(name))
    return samuraidonCard(name);
  if (ONIGIRIDON_NAMES.includes(name))
    return onigiridonCard(name);
  if (TAIYAKIDON_NAMES.includes(name))
    return taiyakidonCard(name);
  if (KAMEDON_NAMES.includes(name))
    return kamedonCard(name);
  if (PENGINDON_NAMES.includes(name))
    return pengindonCard(name);
  if (UNADON_NAMES.includes(name))
    return unadonCard(name);
  if (BACHIO_NAMES.includes(name))
    return bachioCard(name);
  if (MEIJINDON_NAMES.includes(name))
    return meijindonCard(name);
  if (ONIDON_NAMES.includes(name))
    return onidonCard(name);
  if (YUKIDON_NAMES.includes(name))
    return yukidonCard(name);
  if (SAKURADON_NAMES.includes(name))
    return sakuradonCard(name);
  if (MATSURIDON_NAMES.includes(name))
    return matsuridonCard(name);
  if (KINGYODON_NAMES.includes(name))
    return kingyodonCard(name);
  if (KABUTODON_NAMES.includes(name))
    return kabutodonCard(name);
  if (KUWAGATADON_NAMES.includes(name))
    return kuwagatadonCard(name);
  if (TENGUDON_NAMES.includes(name))
    return tengudonCard(name);
  if (YAYOI_NAMES.includes(name))
    return yayoiCard(name);
  if (EIKO_NAMES.includes(name))
    return eikoCard(name);
  if (KEITARO_NAMES.includes(name))
    return keitaroCard(name);
  if (SEIRA_NAMES.includes(name))
    return seiraCard(name);
  if (AYANE_NAMES.includes(name))
    return ayaneCard(name);
  if (SAKURAKO_NAMES.includes(name))
    return sakurakoCard(name);
  if (SAYO_NAMES.includes(name))
    return sayoCard(name);
  if (WATARU_NAMES.includes(name))
    return wataruCard(name);
  if (SOTSUGYOSEI_NAMES.includes(name))
    return sotsugyoseiCard(name);
  if (NINGYOU_NAMES.includes(name))
    return ningyouCard(name);
  if (HJOUSHI_NAMES.includes(name))
    return hjoushiCard(name);
  if (FTUNNEL_NAMES.includes(name))
    return ftunnelCard(name);
  if (SSCHOOL_NAMES.includes(name))
    return sschoolCard(name);
  if (AI_NAMES.includes(name))
    return aiCard(name);
  if (KAMISAMA_NAMES.includes(name))
    return kamisamaCard(name);
  if (NARUTO_NAMES.includes(name))
    return narutoCard(name);
  if (SASUKE_NAMES.includes(name))
    return sasukeCard(name);
  if (SAKURA_NAMES.includes(name))
    return sakuraCard(name);
  if (KAKASHI_NAMES.includes(name))
    return kakashiCard(name);
  if (SHIKAMARU_NAMES.includes(name))
    return shikamaruCard(name);
  if (CHOJI_NAMES.includes(name))
    return chojiCard(name);
  if (INO_NAMES.includes(name))
    return inoCard(name);
  if (SHINO_NAMES.includes(name))
    return shinoCard(name);
  if (KIBA_NAMES.includes(name))
    return kibaCard(name);
  if (HINATA_NAMES.includes(name))
    return hinataCard(name);
  if (HOMIKA_NAMES.includes(name))
    return homikaCard(name);
  if (KOTATSU_NAMES.includes(name))
    return kotatsuCard(name);
  if (TERRYBOGARD_NAMES.includes(name))
    return terrybogardCard(name);
  if (GILGAMESHFF_NAMES.includes(name))
    return gilgameshffCard(name);
  if (NEJI_NAMES.includes(name))
    return nejiCard(name);
  if (LEE_NAMES.includes(name))
    return leeCard(name);
  if (TENTEN_NAMES.includes(name))
    return tentenCard(name);
  if (GAI_NAMES.includes(name))
    return gaiCard(name);
  if (ASUMA_NAMES.includes(name))
    return asumaCard(name);
  if (KURENAI_NAMES.includes(name))
    return kurenaiCard(name);
  if (JIRAIYA_NAMES.includes(name))
    return jiraiyaCard(name);
  if (TSUNADE_NAMES.includes(name))
    return tsunadeCard(name);
  if (OROCHIMARU_NAMES.includes(name))
    return orochimaruCard(name);
  if (KABUTO_NARUTO_NAMES.includes(name))
    return kabutoNarutoCard(name);
  if (GAARA_NAMES.includes(name))
    return gaaraCard(name);
  if (KANKURO_NAMES.includes(name))
    return kankuroCard(name);
  if (TEMARI_NAMES.includes(name))
    return temariCard(name);
  if (ITACHI_NAMES.includes(name))
    return itachiCard(name);
  if (KISAME_NAMES.includes(name))
    return kisameCard(name);
  if (DEIDARA_NAMES.includes(name))
    return deidaraCard(name);
  if (SASORI_NAMES.includes(name))
    return sasoriCard(name);
  if (HIDAN_NAMES.includes(name))
    return hidanCard(name);
  if (KAKUZU_NAMES.includes(name))
    return kakuzuCard(name);
  if (KONAN_NAMES.includes(name))
    return konanCard(name);
  if (PAIN_NAMES.includes(name))
    return painCard(name);
  if (NAGATO_NAMES.includes(name))
    return nagatoCard(name);
  if (OBITO_NAMES.includes(name))
    return obitoCard(name);
  if (ZETSU_NAMES.includes(name))
    return zetsuCard(name);
  if (MADARA_NAMES.includes(name))
    return madaraCard(name);
  if (HASHIRAMA_NAMES.includes(name))
    return hashiramaCard(name);
  if (TOBIRAMA_NAMES.includes(name))
    return tobiramaCard(name);
  if (HIRUZEN_NAMES.includes(name))
    return hiruzenCard(name);
  if (MINATO_NAMES.includes(name))
    return minatoCard(name);
  if (KUSHINA_NAMES.includes(name))
    return kushinaCard(name);
  if (SAI_NAMES.includes(name))
    return saiCard(name);
  if (YAMATO_NARUTO_NAMES.includes(name))
    return yamatoNarutoCard(name);
  if (DANZO_NAMES.includes(name))
    return danzoCard(name);
  if (IRUKA_NAMES.includes(name))
    return irukaCard(name);
  if (SHIZUNE_NAMES.includes(name))
    return shizuneCard(name);
  if (ZABUZA_NAMES.includes(name))
    return zabuzaCard(name);
  if (HAKU_NAMES.includes(name))
    return hakuCard(name);
  if (KILLERBEE_NAMES.includes(name))
    return killerbeeCard(name);
  if (RAIKAGE_NAMES.includes(name))
    return raikageCard(name);
  if (DARUI_NAMES.includes(name))
    return daruiCard(name);
  if (MEI_NAMES.includes(name))
    return meiCard(name);
  if (CHOJURO_NAMES.includes(name))
    return chojuroCard(name);
  if (SUIGETSU_NAMES.includes(name))
    return suigetsuCard(name);
  if (KARIN_NARUTO_NAMES.includes(name))
    return karinNarutoCard(name);
  if (JUGO_NAMES.includes(name))
    return jugoCard(name);
  if (KAGUYA_NAMES.includes(name))
    return kaguyaCard(name);
  if (HAGOROMO_NAMES.includes(name))
    return hagoromoCard(name);
  if (SHISUI_NAMES.includes(name))
    return shisuiCard(name);
  if (IZUNA_NAMES.includes(name))
    return izunaCard(name);
  if (KONOHAMARU_NAMES.includes(name))
    return konohamaruCard(name);
  if (MOEGI_NAMES.includes(name))
    return moegiCard(name);
  if (UDON_NAMES.includes(name))
    return udonCard(name);
  if (SHIKAKU_NAMES.includes(name))
    return shikakuCard(name);
  if (INOICHI_NAMES.includes(name))
    return inoichiCard(name);
  if (CHOUZA_NAMES.includes(name))
    return chouzaCard(name);
  if (HIASHI_NAMES.includes(name))
    return hiashiCard(name);
  if (IBIKI_NAMES.includes(name))
    return ibikiCard(name);
  if (ANKO_NAMES.includes(name))
    return ankoCard(name);
  if (HAYATE_NAMES.includes(name))
    return hayateCard(name);
  if (YUGAO_NAMES.includes(name))
    return yugaoCard(name);
  if (GENMA_NARUTO_NAMES.includes(name))
    return genmaNarutoCard(name);
  if (RAIDO_NAMES.includes(name))
    return raidoCard(name);
  if (EBISU_NAMES.includes(name))
    return ebisuCard(name);
  if (TEUCHI_NAMES.includes(name))
    return teuchiCard(name);
  if (AYAME_NAMES.includes(name))
    return ayameCard(name);
  if (KURAMA_NARUTO_NAMES.includes(name))
    return kuramaNarutoCard(name);
  if (SHUKAKU_NAMES.includes(name))
    return shukakuCard(name);
  if (MATATABI_NAMES.includes(name))
    return matatabiCard(name);
  if (ISOBU_NAMES.includes(name))
    return isobuCard(name);
  if (GYUKI_NAMES.includes(name))
    return gyukiCard(name);
  if (CHOMEI_NAMES.includes(name))
    return chomeiCard(name);
  if (SAIKEN_NAMES.includes(name))
    return saikenCard(name);
  if (KOKUOU_NAMES.includes(name))
    return kokuouCard(name);
  if (FUGAKU_NAMES.includes(name))
    return fugakuCard(name);
  if (MIRAI_NAMES.includes(name))
    return miraiCard(name);
  if (ASHURA_NAMES.includes(name))
    return ashuraCard(name);
  if (INDRA_NAMES.includes(name))
    return indraCard(name);
  if (HANABI_NAMES.includes(name))
    return hanabiCard(name);
  if (HANA_NAMES.includes(name))
    return hanaCard(name);
  if (SHIBI_NAMES.includes(name))
    return shibiCard(name);
  if (DAN_NAMES.includes(name))
    return danCard(name);
  if (GENGETSU_NAMES.includes(name))
    return gengetsuCard(name);
  if (MU_NAMES.includes(name))
    return muCard(name);
  if (THIRDRAIKAGE_NAMES.includes(name))
    return thirdraikageCard(name);
  if (RASA_NAMES.includes(name))
    return rasaCard(name);
  if (HANZO_NAMES.includes(name))
    return hanzoCard(name);
  if (CHIYO_NAMES.includes(name))
    return chiyoCard(name);
  if (PAKURA_NAMES.includes(name))
    return pakuraCard(name);
  if (YASHAMARU_NAMES.includes(name))
    return yashamaruCard(name);
  if (MITO_NARUTO_NAMES.includes(name))
    return mitoNarutoCard(name);
  if (HARGON_NAMES.includes(name))
    return hargonCard(name);
  if (SIDOH_NAMES.includes(name))
    return sidohCard(name);
  if (DEATHMORE_NAMES.includes(name))
    return deathmoreCard(name);
  if (MUDO_NAMES.includes(name))
    return mudoCard(name);
  if (DHOULMAGUS_NAMES.includes(name))
    return dhoulmagusCard(name);
  if (RHAPTHORNE_NAMES.includes(name))
    return rhapthorneCard(name);
  if (ORGODEMIR_NAMES.includes(name))
    return orgodemirCard(name);
  if (MILDRATH_NAMES.includes(name))
    return mildrathCard(name);
  if (DARKDRIUM_NAMES.includes(name))
    return darkdriumCard(name);
  if (GRACOS_NAMES.includes(name))
    return gracosCard(name);
  if (JAMI_NAMES.includes(name))
    return jamiCard(name);
  if (GONZ_NAMES.includes(name))
    return gonzCard(name);
  if (GEMA_NAMES.includes(name))
    return gemaCard(name);
  if (IBUL_NAMES.includes(name))
    return ibulCard(name);
  if (MARCELLO_NAMES.includes(name))
    return marcelloCard(name);
  if (LEOPOLD_NAMES.includes(name))
    return leopoldCard(name);
  if (ERGIOS_NAMES.includes(name))
    return ergiosCard(name);
  if (GREIG_NAMES.includes(name))
    return greigCard(name);
  if (CAMUS_NAMES.includes(name))
    return camusCard(name);
  if (VERONICA_NAMES.includes(name))
    return veronicaCard(name);
  if (SERENA_NAMES.includes(name))
    return serenaCard(name);
  if (SILVIA_NAMES.includes(name))
    return silviaCard(name);
  if (MARTINA_NAMES.includes(name))
    return martinaCard(name);
  if (RAB_NAMES.includes(name))
    return rabCard(name);
  if (JASPER_NAMES.includes(name))
    return jasperCard(name);
  if (BIANCA_NAMES.includes(name))
    return biancaCard(name);
  if (FLORA_NAMES.includes(name))
    return floraCard(name);
  if (DEBORAH_NAMES.includes(name))
    return deborahCard(name);
  if (YANGUS_NAMES.includes(name))
    return yangusCard(name);
  if (JESSICA_DQ_NAMES.includes(name))
    return jessicaDqCard(name);
  if (ANGELO_NAMES.includes(name))
    return angeloCard(name);
  if (TORNEKO_NAMES.includes(name))
    return tornekoCard(name);
  if (MINEA_NAMES.includes(name))
    return mineaCard(name);
  if (MAYA_NAMES.includes(name))
    return mayaCard(name);
  if (RAGNAR_NAMES.includes(name))
    return ragnarCard(name);
  if (HOIMIN_NAMES.includes(name))
    return hoiminCard(name);
  if (PRINCESSA_NAMES.includes(name))
    return princessaCard(name);
  if (PRINCEK_NAMES.includes(name))
    return princekCard(name);
  if (PRINCEL_NAMES.includes(name))
    return princelCard(name);
  if (KANDATA_NAMES.includes(name))
    return kandataCard(name);
  if (OROCHI_NAMES.includes(name))
    return orochiCard(name);
  if (BATTLEREX_NAMES.includes(name))
    return battlerexCard(name);
  if (KILLERMACHINE_NAMES.includes(name))
    return killermachineCard(name);
  if (DQGOLEM_NAMES.includes(name))
    return dqgolemCard(name);
  if (DQDRAGON_NAMES.includes(name))
    return dqdragonCard(name);
  if (CHIMERA_NAMES.includes(name))
    return chimeraCard(name);
  if (METALHUNTER_NAMES.includes(name))
    return metalhunterCard(name);
  if (KILLERARMOR_NAMES.includes(name))
    return killerarmorCard(name);
  if (WANDERINGARMOR_NAMES.includes(name))
    return wanderingarmorCard(name);
  if (DEMONKNIGHT_NAMES.includes(name))
    return demonknightCard(name);
  if (GRIMNOBLE_NAMES.includes(name))
    return grimnobleCard(name);
  if (BELIAL_NAMES.includes(name))
    return belialCard(name);
  if (ARCHDEMON_NAMES.includes(name))
    return archdemonCard(name);
  if (GIGANTES_NAMES.includes(name))
    return gigantesCard(name);
  if (TROLL_NAMES.includes(name))
    return trollCard(name);
  if (ORC_NAMES.includes(name))
    return orcCard(name);
  if (KILLERPANTHER_NAMES.includes(name))
    return killerpantherCard(name);
  if (BABYPANTHER_NAMES.includes(name))
    return babypantherCard(name);
  if (DRACKY_NAMES.includes(name))
    return drackyCard(name);
  if (DQMAGE_NAMES.includes(name))
    return dqmageCard(name);
  if (MIMIC_NAMES.includes(name))
    return mimicCard(name);
  if (CANNIBOX_NAMES.includes(name))
    return canniboxCard(name);
  if (BIGSCORPION_NAMES.includes(name))
    return bigscorpionCard(name);
  if (HELLBATTLER_NAMES.includes(name))
    return hellbattlerCard(name);
  if (BLACKDRAGON_NAMES.includes(name))
    return blackdragonCard(name);
  if (GREATDRAGON_NAMES.includes(name))
    return greatdragonCard(name);
  if (SKYDRAGON_NAMES.includes(name))
    return skydragonCard(name);
  if (ARCHMAGE_NAMES.includes(name))
    return archmageCard(name);
  if (EVILPRIEST_NAMES.includes(name))
    return evilpriestCard(name);
  if (SATANGENERAL_NAMES.includes(name))
    return satangeneralCard(name);
  if (GYUMEI_NAMES.includes(name))
    return gyumeiCard(name);
  if (ROTO_NAMES.includes(name))
    return rotoCard(name);
  if (SOLO_NAMES.includes(name))
    return soloCard(name);
  if (PAPAS_NAMES.includes(name))
    return papasCard(name);
  if (SANCHO_NAMES.includes(name))
    return sanchoCard(name);
  if (REX_NAMES.includes(name))
    return rexCard(name);
  if (TABITHA_NAMES.includes(name))
    return tabithaCard(name);
  if (DAI_NAMES.includes(name))
    return daiCard(name);
  if (POPP_NAMES.includes(name))
    return poppCard(name);
  if (HYUNCKEL_NAMES.includes(name))
    return hyunckelCard(name);
  if (MAAM_NAMES.includes(name))
    return maamCard(name);
  if (CROCODINE_NAMES.includes(name))
    return crocodineCard(name);
  if (BARAN_NAMES.includes(name))
    return baranCard(name);
  if (HADLAR_NAMES.includes(name))
    return hadlarCard(name);
  if (AVAN_NAMES.includes(name))
    return avanCard(name);
  if (GOME_NAMES.includes(name))
    return gomeCard(name);
  if (MISTBURN_NAMES.includes(name))
    return mistburnCard(name);
  if (KILLBURN_NAMES.includes(name))
    return killburnCard(name);
  if (VEARN_NAMES.includes(name))
    return vearnCard(name);
  if (ZABOERA_NAMES.includes(name))
    return zaboeraCard(name);
  if (FLAZZARD_NAMES.includes(name))
    return flazzardCard(name);
  if (LEONA_NAMES.includes(name))
    return leonaCard(name);
  if (MIKEY_NAMES.includes(name))
    return mikeyCard(name);
  if (DRAKEN_NAMES.includes(name))
    return drakenCard(name);
  if (TAKEMICHI_NAMES.includes(name))
    return takemichiCard(name);
  if (BAJI_NAMES.includes(name))
    return bajiCard(name);
  if (CHIFUYU_NAMES.includes(name))
    return chifuyuCard(name);
  if (MITSUYA_NAMES.includes(name))
    return mitsuyaCard(name);
  if (PAHCHIN_NAMES.includes(name))
    return pahchinCard(name);
  if (PEHYAN_NAMES.includes(name))
    return pehyanCard(name);
  if (SMILEY_NAMES.includes(name))
    return smileyCard(name);
  if (ANGRY_NAMES.includes(name))
    return angryCard(name);
  if (MUCHO_NAMES.includes(name))
    return muchoCard(name);
  if (HANMA_NAMES.includes(name))
    return hanmaCard(name);
  if (KISAKI_NAMES.includes(name))
    return kisakiCard(name);
  if (KAZUTORA_NAMES.includes(name))
    return kazutoraCard(name);
  if (INUPI_NAMES.includes(name))
    return inupiCard(name);
  if (KOKO_NAMES.includes(name))
    return kokoCard(name);
  if (TAIJU_TR_NAMES.includes(name))
    return taijuTrCard(name);
  if (HAKKAI_NAMES.includes(name))
    return hakkaiCard(name);
  if (YUZUHA_NAMES.includes(name))
    return yuzuhaCard(name);
  if (IZANA_NAMES.includes(name))
    return izanaCard(name);
  if (KAKUCHO_NAMES.includes(name))
    return kakuchoCard(name);
  if (RAN_NAMES.includes(name))
    return ranCard(name);
  if (RINDO_NAMES.includes(name))
    return rindoCard(name);
  if (MOCCHI_NAMES.includes(name))
    return mocchiCard(name);
  if (SHION_TR_NAMES.includes(name))
    return shionTrCard(name);
  if (SHINICHIRO_NAMES.includes(name))
    return shinichiroCard(name);
  if (EMMA_NAMES.includes(name))
    return emmaCard(name);
  if (HINA_TR_NAMES.includes(name))
    return hinaTrCard(name);
  if (NAOTO_NAMES.includes(name))
    return naotoCard(name);
  if (AKKUN_NAMES.includes(name))
    return akkunCard(name);
  if (TSUCHINOKO_NAMES.includes(name))
    return tsuchinokoCard(name);
  if (JONATHAN_NAMES.includes(name))
    return jonathanCard(name);
  if (SPEEDWAGON_NAMES.includes(name))
    return speedwagonCard(name);
  if (ZEPPELI_NAMES.includes(name))
    return zeppeliCard(name);
  if (DIO1_NAMES.includes(name))
    return dio1Card(name);
  if (JOSEPH_NAMES.includes(name))
    return josephCard(name);
  if (CAESAR_NAMES.includes(name))
    return caesarCard(name);
  if (LISA_NAMES.includes(name))
    return lisaCard(name);
  if (STROHEIM_NAMES.includes(name))
    return stroheimCard(name);
  if (KARS_NAMES.includes(name))
    return karsCard(name);
  if (ESIDISI_NAMES.includes(name))
    return esidisiCard(name);
  if (WAMUU_NAMES.includes(name))
    return wamuuCard(name);
  if (POLNAREFF_NAMES.includes(name))
    return polnareffCard(name);
  if (AVDOL_NAMES.includes(name))
    return avdolCard(name);
  if (IGGY_NAMES.includes(name))
    return iggyCard(name);
  if (DIO3_NAMES.includes(name))
    return dio3Card(name);
  if (VANILLA_NAMES.includes(name))
    return vanillaCard(name);
  if (HOLHORSE_NAMES.includes(name))
    return holhorseCard(name);
  if (NDOUL_NAMES.includes(name))
    return ndoulCard(name);
  if (MARIAH_NAMES.includes(name))
    return mariahCard(name);
  if (PETSHOP_NAMES.includes(name))
    return petshopCard(name);
  if (JOSUKE_NAMES.includes(name))
    return josukeCard(name);
  if (OKUYASU_NAMES.includes(name))
    return okuyasuCard(name);
  if (KOICHI_NAMES.includes(name))
    return koichiCard(name);
  if (ROHAN_NAMES.includes(name))
    return rohanCard(name);
  if (KIRA_NAMES.includes(name))
    return kiraCard(name);
  if (YUKAKO_NAMES.includes(name))
    return yukakoCard(name);
  if (SHIGECHI_NAMES.includes(name))
    return shigechiCard(name);
  if (AYA_NAMES.includes(name))
    return ayaCard(name);
  if (MIKITAKA_NAMES.includes(name))
    return mikitakaCard(name);
  if (ANGELO_DQ_NAMES.includes(name))
    return angeloDqCard(name);
  if (KEICHO_NAMES.includes(name))
    return keichoCard(name);
  if (TAMAMI_NAMES.includes(name))
    return tamamiCard(name);
  if (TONIO_NAMES.includes(name))
    return tonioCard(name);
  if (HAZAMADA_NAMES.includes(name))
    return hazamadaCard(name);
  if (AKIRA_NAMES.includes(name))
    return akiraCard(name);
  if (GIORNO_NAMES.includes(name))
    return giornoCard(name);
  if (BUCCIARATI_NAMES.includes(name))
    return bucciaratiCard(name);
  if (ABBACCHIO_NAMES.includes(name))
    return abbacchioCard(name);
  if (MISTA_NAMES.includes(name))
    return mistaCard(name);
  if (NARANCIA_NAMES.includes(name))
    return naranciaCard(name);
  if (FUGO_NAMES.includes(name))
    return fugoCard(name);
  if (TRISH_NAMES.includes(name))
    return trishCard(name);
  if (DIAVOLO_NAMES.includes(name))
    return diavoloCard(name);
  if (DOPPIO_NAMES.includes(name))
    return doppioCard(name);
  if (POLPO_NAMES.includes(name))
    return polpoCard(name);
  if (PROSCIUTTO_NAMES.includes(name))
    return prosciuttoCard(name);
  if (RISOTTO_NAMES.includes(name))
    return risottoCard(name);
  if (CIOCCOLATA_NAMES.includes(name))
    return cioccolataCard(name);
  if (JOLYNE_NAMES.includes(name))
    return jolyneCard(name);
  if (ERMES_NAMES.includes(name))
    return ermesCard(name);
  if (FF_NAMES.includes(name))
    return ffCard(name);
  if (ANASUI_NAMES.includes(name))
    return anasuiCard(name);
  if (WEATHER_NAMES.includes(name))
    return weatherCard(name);
  if (PUCCI_NAMES.includes(name))
    return pucciCard(name);
  if (EMPORIO_NAMES.includes(name))
    return emporioCard(name);
  if (JOHNNY_NAMES.includes(name))
    return johnnyCard(name);
  if (GYRO_NAMES.includes(name))
    return gyroCard(name);
  if (VALENTINE_NAMES.includes(name))
    return valentineCard(name);
  if (DIEGO_NAMES.includes(name))
    return diegoCard(name);
  if (HOTPANTS_NAMES.includes(name))
    return hotpantsCard(name);
  if (WEKAPIPO_NAMES.includes(name))
    return wekapipoCard(name);
  if (JOSUKE8_NAMES.includes(name))
    return josuke8Card(name);
  if (YASUHO_NAMES.includes(name))
    return yasuhoCard(name);
  if (JOBIN_NAMES.includes(name))
    return jobinCard(name);
  if (TOORU_NAMES.includes(name))
    return tooruCard(name);
  if (MAMEZUKU_NAMES.includes(name))
    return mamezukuCard(name);
  if (JODIO_NAMES.includes(name))
    return jodioCard(name);
  if (DRAGONA_NAMES.includes(name))
    return dragonaCard(name);
  if (PACO_NAMES.includes(name))
    return pacoCard(name);
  if (USAGI_JOJO_NAMES.includes(name))
    return usagiJojoCard(name);
  if (CHARMINGMAN_NAMES.includes(name))
    return charmingmanCard(name);
  if (TARKUS_NAMES.includes(name))
    return tarkusCard(name);
  if (BRUFORD_NAMES.includes(name))
    return brufordCard(name);
  if (DIRE_NAMES.includes(name))
    return direCard(name);
  if (STRAIZO_NAMES.includes(name))
    return straizoCard(name);
  if (SANTANA_NAMES.includes(name))
    return santanaCard(name);
  if (DARBY_NAMES.includes(name))
    return darbyCard(name);
  if (TDARBY_NAMES.includes(name))
    return tdarbyCard(name);
  if (ALESSI_NAMES.includes(name))
    return alessiCard(name);
  if (OINGO_NAMES.includes(name))
    return oingoCard(name);
  if (BOINGO_NAMES.includes(name))
    return boingoCard(name);
  if (MIDLER_NAMES.includes(name))
    return midlerCard(name);
  if (ENYA_NAMES.includes(name))
    return enyaCard(name);
  if (JGEIL_NAMES.includes(name))
    return jgeilCard(name);
  if (RUBBER_NAMES.includes(name))
    return rubberCard(name);
  if (KENZO_NAMES.includes(name))
    return kenzoCard(name);
  if (GUCCIO_NAMES.includes(name))
    return guccioCard(name);
  if (RIKIEL_NAMES.includes(name))
    return rikielCard(name);
  if (VERSUS_NAMES.includes(name))
    return versusCard(name);
  if (GHIACCIO_NAMES.includes(name))
    return ghiaccioCard(name);
  if (MELONE_NAMES.includes(name))
    return meloneCard(name);
  if (PESCI_NAMES.includes(name))
    return pesciCard(name);
  if (SECCO_NAMES.includes(name))
    return seccoCard(name);
  if (LUCY_NAMES.includes(name))
    return lucyCard(name);
  if (RINGO_NAMES.includes(name))
    return ringoCard(name);
  if (SANDMAN_NAMES.includes(name))
    return sandmanCard(name);
  if (JOSHU_NAMES.includes(name))
    return joshuCard(name);
  if (KAATO_NAMES.includes(name))
    return kaatoCard(name);
  if (KILLUA_NAMES.includes(name))
    return killuaCard(name);
  if (KURAPICA_NAMES.includes(name))
    return kurapicaCard(name);
  if (LEORIO_NAMES.includes(name))
    return leorioCard(name);
  if (HISOKA_NAMES.includes(name))
    return hisokaCard(name);
  if (ILLUMI_NAMES.includes(name))
    return illumiCard(name);
  if (CHROLLO_NAMES.includes(name))
    return chrolloCard(name);
  if (FEITAN_NAMES.includes(name))
    return feitanCard(name);
  if (MACHI_NAMES.includes(name))
    return machiCard(name);
  if (SHALNARK_NAMES.includes(name))
    return shalnarkCard(name);
  if (PHINKS_NAMES.includes(name))
    return phinksCard(name);
  if (FRANKLIN_NAMES.includes(name))
    return franklinCard(name);
  if (SHIZUKU_NAMES.includes(name))
    return shizukuCard(name);
  if (PAKUNODA_NAMES.includes(name))
    return pakunodaCard(name);
  if (UVOGIN_NAMES.includes(name))
    return uvoginCard(name);
  if (NOBUNAGA_HXH_NAMES.includes(name))
    return nobunagaHxhCard(name);
  if (BONOLENOV_NAMES.includes(name))
    return bonolenovCard(name);
  if (KORTOPI_NAMES.includes(name))
    return kortopiCard(name);
  if (MERUEM_NAMES.includes(name))
    return meruemCard(name);
  if (PITOU_NAMES.includes(name))
    return pitouCard(name);
  if (POUF_NAMES.includes(name))
    return poufCard(name);
  if (YOUPI_NAMES.includes(name))
    return youpiCard(name);
  if (KOMUGI_NAMES.includes(name))
    return komugiCard(name);
  if (NETERO_NAMES.includes(name))
    return neteroCard(name);
  if (BISCUIT_NAMES.includes(name))
    return biscuitCard(name);
  if (WING_NAMES.includes(name))
    return wingCard(name);
  if (ZUSHI_NAMES.includes(name))
    return zushiCard(name);
  if (GING_NAMES.includes(name))
    return gingCard(name);
  if (KITE_NAMES.includes(name))
    return kiteCard(name);
  if (KNOV_NAMES.includes(name))
    return knovCard(name);
  if (MORAU_NAMES.includes(name))
    return morauCard(name);
  if (KNUCKLE_NAMES.includes(name))
    return knuckleCard(name);
  if (SHOOT_NAMES.includes(name))
    return shootCard(name);
  if (PALM_NAMES.includes(name))
    return palmCard(name);
  if (IKALGO_NAMES.includes(name))
    return ikalgoCard(name);
  if (MELEORON_NAMES.includes(name))
    return meleoronCard(name);
  if (WELFIN_NAMES.includes(name))
    return welfinCard(name);
  if (COLT_NAMES.includes(name))
    return coltCard(name);
  if (ZAZAN_NAMES.includes(name))
    return zazanCard(name);
  if (LEOL_NAMES.includes(name))
    return leolCard(name);
  if (CHEETU_NAMES.includes(name))
    return cheetuCard(name);
  if (QUEEN_NAMES.includes(name))
    return queenCard(name);
  if (SILVA_NAMES.includes(name))
    return silvaCard(name);
  if (ZENO_HXH_NAMES.includes(name))
    return zenoHxhCard(name);
  if (KIKYO_NAMES.includes(name))
    return kikyoCard(name);
  if (MILLUKI_NAMES.includes(name))
    return millukiCard(name);
  if (KALLUTO_NAMES.includes(name))
    return kallutoCard(name);
  if (ALLUKA_NAMES.includes(name))
    return allukaCard(name);
  if (GOTOH_NAMES.includes(name))
    return gotohCard(name);
  if (CANARY_NAMES.includes(name))
    return canaryCard(name);
  if (TONPA_NAMES.includes(name))
    return tonpaCard(name);
  if (POKKLE_NAMES.includes(name))
    return pokkleCard(name);
  if (PONZU_NAMES.includes(name))
    return ponzuCard(name);
  if (HANZO_NARUTO_NAMES.includes(name))
    return hanzoNarutoCard(name);
  if (KURTON_NAMES.includes(name))
    return kurtonCard(name);
  if (MENCHI_NAMES.includes(name))
    return menchiCard(name);
  if (BUHARA_NAMES.includes(name))
    return buharaCard(name);
  if (LIPPO_NAMES.includes(name))
    return lippoCard(name);
  if (Kastro_NAMES.includes(name))
    return kastroCard(name);
  if (SADASO_NAMES.includes(name))
    return sadasoCard(name);
  if (GINGA_NAMES.includes(name))
    return gingaCard(name);
  if (RIEVELT_NAMES.includes(name))
    return rieveltCard(name);
  if (ZEPILE_NAMES.includes(name))
    return zepileCard(name);
  if (SENRITSU_NAMES.includes(name))
    return senritsuCard(name);
  if (BASHO_NAMES.includes(name))
    return bashoCard(name);
  if (BAISE_NAMES.includes(name))
    return baiseCard(name);
  if (DALZOLLENE_NAMES.includes(name))
    return dalzolleneCard(name);
  if (NEON_NAMES.includes(name))
    return neonCard(name);
  if (LIGHT_NAMES.includes(name))
    return lightCard(name);
  if (TSERIEDNICH_NAMES.includes(name))
    return tseriednichCard(name);
  if (BENJAMIN_NAMES.includes(name))
    return benjaminCard(name);
  if (CAMMILA_NAMES.includes(name))
    return cammilaCard(name);
  if (HALKENBURG_NAMES.includes(name))
    return halkenburgCard(name);
  if (KACHO_NAMES.includes(name))
    return kachoCard(name);
  if (FUGETSU_NAMES.includes(name))
    return fugetsuCard(name);
  if (MORENA_NAMES.includes(name))
    return morenaCard(name);
  if (HINRICHT_NAMES.includes(name))
    return hinrichtCard(name);
  if (BILL_NAMES.includes(name))
    return billCard(name);
  if (THETA_NAMES.includes(name))
    return thetaCard(name);
  if (BABIMYNA_NAMES.includes(name))
    return babimynaCard(name);
  if (RAZOR_NAMES.includes(name))
    return razorCard(name);
  if (GENTHRU_NAMES.includes(name))
    return genthruCard(name);
  if (TSUBASA_NAMES.includes(name))
    return tsubasaCard(name);
  if (GORINU_NAMES.includes(name))
    return gorinuCard(name);
  if (ABENGANE_NAMES.includes(name))
    return abenganeCard(name);
  if (BINOLT_NAMES.includes(name))
    return binoltCard(name);
  if (SUB_NAMES.includes(name))
    return subCard(name);
  if (BARA_NAMES.includes(name))
    return baraCard(name);
  if (AMORI_NAMES.includes(name))
    return amoriCard(name);
  if (GERU_NAMES.includes(name))
    return geruCard(name);
  if (PARISTON_NAMES.includes(name))
    return paristonCard(name);
  if (CHEADLE_NAMES.includes(name))
    return cheadleCard(name);
  if (MIZAISTOM_NAMES.includes(name))
    return mizaistomCard(name);
  if (KANZAI_NAMES.includes(name))
    return kanzaiCard(name);
  if (SACCHO_NAMES.includes(name))
    return sacchoCard(name);
  if (BOTOBAI_NAMES.includes(name))
    return botobaiCard(name);
  if (GINTA_NAMES.includes(name))
    return gintaCard(name);
  if (PYON_NAMES.includes(name))
    return pyonCard(name);
  if (RAMMOT_NAMES.includes(name))
    return rammotCard(name);
  if (BEANS_NAMES.includes(name))
    return beansCard(name);
  if (MITOHXH_NAMES.includes(name))
    return mitohxhCard(name);
  if (DWUN_NAMES.includes(name))
    return dwunCard(name);
  if (LIST_NAMES.includes(name))
    return listCard(name);
  if (ELENA_NAMES.includes(name))
    return elenaCard(name);
  if (ETA_NAMES.includes(name))
    return etaCard(name);
  if (BATTERA_NAMES.includes(name))
    return batteraCard(name);
  if (NICKES_NAMES.includes(name))
    return nickesCard(name);
  if (PUHAT_NAMES.includes(name))
    return puhatCard(name);
  if (TSUBONE_NAMES.includes(name))
    return tsuboneCard(name);
  if (AMANE_NAMES.includes(name))
    return amaneCard(name);
  if (BODORO_NAMES.includes(name))
    return bodoroCard(name);
  if (GERETA_NAMES.includes(name))
    return geretaCard(name);
  if (COCCO_NAMES.includes(name))
    return coccoCard(name);
  if (SQUALA_NAMES.includes(name))
    return squalaCard(name);
  if (ZENJI_NAMES.includes(name))
    return zenjiCard(name);
  if (YAMAINU_NAMES.includes(name))
    return yamainuCard(name);
  if (MIMIZU_NAMES.includes(name))
    return mimizuCard(name);
  if (YAMAARASHI_NAMES.includes(name))
    return yamaarashiCard(name);
  if (HIRU_NAMES.includes(name))
    return hiruCard(name);
  if (FUKUROU_NAMES.includes(name))
    return fukurouCard(name);
  if (PEGGY_NAMES.includes(name))
    return peggyCard(name);
  if (BROVUDA_NAMES.includes(name))
    return brovudaCard(name);
  if (FLUTTER_NAMES.includes(name))
    return flutterCard(name);
  if (YUNJU_NAMES.includes(name))
    return yunjuCard(name);
  if (KOALAANT_NAMES.includes(name))
    return koalaantCard(name);
  if (SHIMANO_NAMES.includes(name))
    return shimanoCard(name);
  if (TSUBEPPA_NAMES.includes(name))
    return tsubeppaCard(name);
  if (TYSON_NAMES.includes(name))
    return tysonCard(name);
  if (LUZURUS_NAMES.includes(name))
    return luzurusCard(name);
  if (SALESALE_NAMES.includes(name))
    return salesaleCard(name);
  if (MOMOZE_NAMES.includes(name))
    return momozeCard(name);
  if (MARAYAM_NAMES.includes(name))
    return marayamCard(name);
  if (WOBLE_NAMES.includes(name))
    return wobleCard(name);
  if (OITO_NAMES.includes(name))
    return oitoCard(name);
  if (SAIYU_NAMES.includes(name))
    return saiyuCard(name);
  if (CLUCK_NAMES.includes(name))
    return cluckCard(name);
  if (MAHA_NAMES.includes(name))
    return mahaCard(name);
  if (NANIKA_NAMES.includes(name))
    return nanikaCard(name);
  if (BIZEFF_NAMES.includes(name))
    return bizeffCard(name);
  if (LINSSEN_NAMES.includes(name))
    return linssenCard(name);
  if (BEYOND_NAMES.includes(name))
    return beyondCard(name);
  if (DONFREECSS_NAMES.includes(name))
    return donfreecssCard(name);
  if (ABE_NAMES.includes(name))
    return abeCard(name);
  if (KON_NAMES.includes(name))
    return konCard(name);
  if (DIEGOG_NAMES.includes(name))
    return diegogCard(name);
  if (SEDOKAN_NAMES.includes(name))
    return sedokanCard(name);
  if (BENDOT_NAMES.includes(name))
    return bendotCard(name);
  if (MAJITANI_NAMES.includes(name))
    return majitaniCard(name);
  if (JOHNESS_NAMES.includes(name))
    return johnessCard(name);
  if (NICOLE_NAMES.includes(name))
    return nicoleCard(name);
  if (FUSHI_NAMES.includes(name))
    return fushiCard(name);
  if (JOANNE_NAMES.includes(name))
    return joanneCard(name);
  if (MARCH_NAMES.includes(name))
    return marchCard(name);
  if (PARONA_NAMES.includes(name))
    return paronaCard(name);
  if (PIORAN_NAMES.includes(name))
    return pioranCard(name);
  if (GUGU_NAMES.includes(name))
    return guguCard(name);
  if (REEN_NAMES.includes(name))
    return reenCard(name);
  if (SHIN_FUMETSU_NAMES.includes(name))
    return shinFumetsuCard(name);
  if (ONIGUMA_NAMES.includes(name))
    return onigumaCard(name);
  if (HAYASE_NAMES.includes(name))
    return hayaseCard(name);
  if (KAHAKU_NAMES.includes(name))
    return kahakuCard(name);
  if (HISAME_NAMES.includes(name))
    return hisameCard(name);
  if (TONARI_NAMES.includes(name))
    return tonariCard(name);
  if (SANDEL_NAMES.includes(name))
    return sandelCard(name);
  if (MIA_NAMES.includes(name))
    return miaCard(name);
  if (UROI_NAMES.includes(name))
    return uroiCard(name);
  if (FUUNA_NAMES.includes(name))
    return fuunaCard(name);
  if (TAKUNAHA_NAMES.includes(name))
    return takunahaCard(name);
  if (OBSERVER_NAMES.includes(name))
    return observerCard(name);
  if (KNOCKER_NAMES.includes(name))
    return knockerCard(name);
  if (BONSHEN_NAMES.includes(name))
    return bonshenCard(name);
  if (MESSAR_NAMES.includes(name))
    return messarCard(name);
  if (ALME_NAMES.includes(name))
    return almeCard(name);
  if (CAM_NAMES.includes(name))
    return camCard(name);
  if (TODO_NAMES.includes(name))
    return todoCard(name);
  if (CHABO_NAMES.includes(name))
    return chaboCard(name);
  if (EKO_NAMES.includes(name))
    return ekoCard(name);
  if (MIZUHA_NAMES.includes(name))
    return mizuhaCard(name);
  if (HANNA_NAMES.includes(name))
    return hannaCard(name);
  if (YUKI_NAMES.includes(name))
    return yukiCard(name);
  if (AOKI_NAMES.includes(name))
    return aokiCard(name);
  if (MIMORI_NAMES.includes(name))
    return mimoriCard(name);
  if (KAI_NAMES.includes(name))
    return kaiCard(name);
  if (HYLO_NAMES.includes(name))
    return hyloCard(name);
  if (SERA_FUMETSU_NAMES.includes(name))
    return seraFumetsuCard(name);
  if (ISAKU_NAMES.includes(name))
    return isakuCard(name);
  if (FUSHILION_NAMES.includes(name))
    return fushilionCard(name);
  if (FUSHIBEAR_NAMES.includes(name))
    return fushibearCard(name);
  if (FUSHIMARCH_NAMES.includes(name))
    return fushimarchCard(name);
  if (FUSHIGUGU_NAMES.includes(name))
    return fushiguguCard(name);
  if (FUSHIPIORAN_NAMES.includes(name))
    return fushipioranCard(name);
  if (FUSHITONARI_NAMES.includes(name))
    return fushitonariCard(name);
  if (FUSHIMOLE_NAMES.includes(name))
    return fushimoleCard(name);
  if (FUSHIFISH_NAMES.includes(name))
    return fushifishCard(name);
  if (FUSHIBIRD_NAMES.includes(name))
    return fushibirdCard(name);
  if (FUSHIHORSE_NAMES.includes(name))
    return fushihorseCard(name);
  if (FUSHICRAB_NAMES.includes(name))
    return fushicrabCard(name);
  if (FUSHISNAKE_NAMES.includes(name))
    return fushisnakeCard(name);
  if (FUSHIBOAR_NAMES.includes(name))
    return fushiboarCard(name);
  if (FUSHIDEER_NAMES.includes(name))
    return fushideerCard(name);
  if (FUSHICAT_NAMES.includes(name))
    return fushicatCard(name);
  if (FUSHIDOG_NAMES.includes(name))
    return fushidogCard(name);
  if (KNOCKERCORE_NAMES.includes(name))
    return knockercoreCard(name);
  if (GUARDIANS_NAMES.includes(name))
    return guardiansCard(name);
  if (OYAJI_NAMES.includes(name))
    return oyajiCard(name);
  if (ORB_NAMES.includes(name))
    return orbCard(name);
  if (FUSHIPARONA_NAMES.includes(name))
    return fushiparonaCard(name);
  if (FUSHIKAHAKU_NAMES.includes(name))
    return fushikahakuCard(name);
  if (YANOMEELDER_NAMES.includes(name))
    return yanomeelderCard(name);
  if (KINGRENLIL_NAMES.includes(name))
    return kingrenlilCard(name);
  if (SORA_NAMES.includes(name))
    return soraCard(name);
  if (RIKU_NAMES.includes(name))
    return rikuCard(name);
  if (KAIRI_NAMES.includes(name))
    return kairiCard(name);
  if (ROXAS_NAMES.includes(name))
    return roxasCard(name);
  if (NAMINE_NAMES.includes(name))
    return namineCard(name);
  if (XION_NAMES.includes(name))
    return xionCard(name);
  if (AXEL_NAMES.includes(name))
    return axelCard(name);
  if (TERRA_NAMES.includes(name))
    return terraCard(name);
  if (AQUA_KH_NAMES.includes(name))
    return aquaKhCard(name);
  if (VENTUS_NAMES.includes(name))
    return ventusCard(name);
  if (VANITAS_NAMES.includes(name))
    return vanitasCard(name);
  if (XEANORT_NAMES.includes(name))
    return xeanortCard(name);
  if (ANSEM_NAMES.includes(name))
    return ansemCard(name);
  if (XEMNAS_NAMES.includes(name))
    return xemnasCard(name);
  if (SAIX_NAMES.includes(name))
    return saixCard(name);
  if (XIGBAR_NAMES.includes(name))
    return xigbarCard(name);
  if (XALDIN_NAMES.includes(name))
    return xaldinCard(name);
  if (VEXEN_NAMES.includes(name))
    return vexenCard(name);
  if (LEXAEUS_NAMES.includes(name))
    return lexaeusCard(name);
  if (ZEXION_NAMES.includes(name))
    return zexionCard(name);
  if (DEMYX_NAMES.includes(name))
    return demyxCard(name);
  if (LUXORD_NAMES.includes(name))
    return luxordCard(name);
  if (MARLUXIA_NAMES.includes(name))
    return marluxiaCard(name);
  if (LARXENE_NAMES.includes(name))
    return larxeneCard(name);
  if (DONALD_NAMES.includes(name))
    return donaldCard(name);
  if (GOOFY_NAMES.includes(name))
    return goofyCard(name);
  if (MICKEY_NAMES.includes(name))
    return mickeyCard(name);
  if (MINNIE_NAMES.includes(name))
    return minnieCard(name);
  if (DAISY_NAMES.includes(name))
    return daisyCard(name);
  if (PLUTO_NAMES.includes(name))
    return plutoCard(name);
  if (PETE_NAMES.includes(name))
    return peteCard(name);
  if (CHIP_NAMES.includes(name))
    return chipCard(name);
  if (DALE_NAMES.includes(name))
    return daleCard(name);
  if (SCROOGE_NAMES.includes(name))
    return scroogeCard(name);
  if (HUEY_NAMES.includes(name))
    return hueyCard(name);
  if (DEWEY_NAMES.includes(name))
    return deweyCard(name);
  if (LOUIE_NAMES.includes(name))
    return louieCard(name);
  if (MALEFICENT_NAMES.includes(name))
    return maleficentCard(name);
  if (HADES_NAMES.includes(name))
    return hadesCard(name);
  if (JAFAR_NAMES.includes(name))
    return jafarCard(name);
  if (URSULA_NAMES.includes(name))
    return ursulaCard(name);
  if (OOGIE_NAMES.includes(name))
    return oogieCard(name);
  if (HOOK_NAMES.includes(name))
    return hookCard(name);
  if (FROLLO_NAMES.includes(name))
    return frolloCard(name);
  if (SCAR_NAMES.includes(name))
    return scarCard(name);
  if (CLOUD_NAMES.includes(name))
    return cloudCard(name);
  if (LEONKH_NAMES.includes(name))
    return leonkhCard(name);
  if (YUFFIE_NAMES.includes(name))
    return yuffieCard(name);
  if (AERITH_NAMES.includes(name))
    return aerithCard(name);
  if (TIFA_NAMES.includes(name))
    return tifaCard(name);
  if (SEPHIROTH_NAMES.includes(name))
    return sephirothCard(name);
  if (ZACK_NAMES.includes(name))
    return zackCard(name);
  if (AURON_NAMES.includes(name))
    return auronCard(name);
  if (SELPHIE_NAMES.includes(name))
    return selphieCard(name);
  if (TIDUS_NAMES.includes(name))
    return tidusCard(name);
  if (WAKKA_NAMES.includes(name))
    return wakkaCard(name);
  if (CID_NAMES.includes(name))
    return cidCard(name);
  if (MOOGLE_NAMES.includes(name))
    return moogleCard(name);
  if (HERCULES_NAMES.includes(name))
    return herculesCard(name);
  if (PHIL_NAMES.includes(name))
    return philCard(name);
  if (MEGARA_NAMES.includes(name))
    return megaraCard(name);
  if (ALADDIN_NAMES.includes(name))
    return aladdinCard(name);
  if (JASMINE_NAMES.includes(name))
    return jasmineCard(name);
  if (GENIE_NAMES.includes(name))
    return genieCard(name);
  if (SIMBA_NAMES.includes(name))
    return simbaCard(name);
  if (JACKSK_NAMES.includes(name))
    return jackskCard(name);
  if (SALLY_NAMES.includes(name))
    return sallyCard(name);
  if (JACKSPARROW_NAMES.includes(name))
    return jacksparrowCard(name);
  if (WILL_NAMES.includes(name))
    return willCard(name);
  if (ELIZABETH_NAMES.includes(name))
    return elizabethCard(name);
  if (BARBOSSA_NAMES.includes(name))
    return barbossaCard(name);
  if (TARZAN_NAMES.includes(name))
    return tarzanCard(name);
  if (JANE_NAMES.includes(name))
    return janeCard(name);
  if (MULAN_NAMES.includes(name))
    return mulanCard(name);
  if (MUSHU_NAMES.includes(name))
    return mushuCard(name);
  if (BELLE_NAMES.includes(name))
    return belleCard(name);
  if (BEAST_NAMES.includes(name))
    return beastCard(name);
  if (ALICE_NAMES.includes(name))
    return aliceCard(name);
  if (CHESHIRE_NAMES.includes(name))
    return cheshireCard(name);
  if (PETERPAN_NAMES.includes(name))
    return peterpanCard(name);
  if (TINKERBELL_NAMES.includes(name))
    return tinkerbellCard(name);
  if (CINDERELLA_NAMES.includes(name))
    return cinderellaCard(name);
  if (SNOWWHITE_NAMES.includes(name))
    return snowwhiteCard(name);
  if (AURORA_NAMES.includes(name))
    return auroraCard(name);
  if (RAPUNZEL_NAMES.includes(name))
    return rapunzelCard(name);
  if (FLYNN_NAMES.includes(name))
    return flynnCard(name);
  if (ANNA_NAMES.includes(name))
    return annaCard(name);
  if (ELSA_NAMES.includes(name))
    return elsaCard(name);
  if (OLAF_NAMES.includes(name))
    return olafCard(name);
  if (KRISTOFF_NAMES.includes(name))
    return kristoffCard(name);
  if (HIRO_KH_NAMES.includes(name))
    return hiroKhCard(name);
  if (BAYMAX_NAMES.includes(name))
    return baymaxCard(name);
  if (WOODY_NAMES.includes(name))
    return woodyCard(name);
  if (BUZZ_NAMES.includes(name))
    return buzzCard(name);
  if (SULLY_NAMES.includes(name))
    return sullyCard(name);
  if (MIKE_NAMES.includes(name))
    return mikeCard(name);
  if (RALPH_NAMES.includes(name))
    return ralphCard(name);
  if (REMI_NAMES.includes(name))
    return remiCard(name);
  if (ERAQUS_NAMES.includes(name))
    return eraqusCard(name);
  if (YOUNGX_NAMES.includes(name))
    return youngxCard(name);
  if (NATSU_NAMES.includes(name))
    return natsuCard(name);
  if (LUCY_FT_NAMES.includes(name))
    return lucyFtCard(name);
  if (HAPPY_NAMES.includes(name))
    return happyCard(name);
  if (GRAY_NAMES.includes(name))
    return grayCard(name);
  if (ERZA_NAMES.includes(name))
    return erzaCard(name);
  if (WENDY_NAMES.includes(name))
    return wendyCard(name);
  if (CHARLE_NAMES.includes(name))
    return charleCard(name);
  if (GAJEEL_NAMES.includes(name))
    return gajeelCard(name);
  if (LILY_NAMES.includes(name))
    return lilyCard(name);
  if (JUVIA_NAMES.includes(name))
    return juviaCard(name);
  if (LAXUS_NAMES.includes(name))
    return laxusCard(name);
  if (MIRAJANE_NAMES.includes(name))
    return mirajaneCard(name);
  if (ELFMAN_NAMES.includes(name))
    return elfmanCard(name);
  if (LISANNA_NAMES.includes(name))
    return lisannaCard(name);
  if (CANA_NAMES.includes(name))
    return canaCard(name);
  if (MAKAROV_NAMES.includes(name))
    return makarovCard(name);
  if (GILDARTS_NAMES.includes(name))
    return gildartsCard(name);
  if (LEVY_NAMES.includes(name))
    return levyCard(name);
  if (LOKE_NAMES.includes(name))
    return lokeCard(name);
  if (AQUARIUS_NAMES.includes(name))
    return aquariusCard(name);
  if (VIRGO_NAMES.includes(name))
    return virgoCard(name);
  if (TAURUS_NAMES.includes(name))
    return taurusFtCard(name);
  if (JELLAL_NAMES.includes(name))
    return jellalCard(name);
  if (MYSTOGAN_NAMES.includes(name))
    return mystoganCard(name);
  if (ULTEAR_NAMES.includes(name))
    return ultearCard(name);
  if (MEREDY_NAMES.includes(name))
    return meredyCard(name);
  if (LYON_NAMES.includes(name))
    return lyonCard(name);
  if (CHERIA_NAMES.includes(name))
    return cheriaCard(name);
  if (STING_NAMES.includes(name))
    return stingCard(name);
  if (ROGUE_NAMES.includes(name))
    return rogueCard(name);
  if (MINERVA_FT_NAMES.includes(name))
    return minervaFtCard(name);
  if (YUKINO_NAMES.includes(name))
    return yukinoCard(name);
  if (LECTOR_NAMES.includes(name))
    return lectorCard(name);
  if (FROSCH_NAMES.includes(name))
    return froschCard(name);
  if (ZEREF_NAMES.includes(name))
    return zerefCard(name);
  if (MAVIS_NAMES.includes(name))
    return mavisCard(name);
  if (ACNOLOGIA_NAMES.includes(name))
    return acnologiaCard(name);
  if (IGNEEL_NAMES.includes(name))
    return igneelCard(name);
  if (GRANDEENEY_NAMES.includes(name))
    return grandeeneyCard(name);
  if (METALLICANA_NAMES.includes(name))
    return metallicanaCard(name);
  if (HADES_FT_NAMES.includes(name))
    return hadesFtCard(name);
  if (UL_NAMES.includes(name))
    return ulCard(name);
  if (COBRA_NAMES.includes(name))
    return cobraFtCard(name);
  if (SORANO_NAMES.includes(name))
    return soranoCard(name);
  if (MIDNIGHT_NAMES.includes(name))
    return midnightCard(name);
  if (IRENE_NAMES.includes(name))
    return ireneCard(name);
  if (AUGUST_NAMES.includes(name))
    return augustCard(name);
  if (LARCADE_NAMES.includes(name))
    return larcadeCard(name);
  if (BRANDISH_NAMES.includes(name))
    return brandishCard(name);
  if (DIMARIA_NAMES.includes(name))
    return dimariaCard(name);
  if (GODSERENA_NAMES.includes(name))
    return godserenaCard(name);
  if (INVEL_NAMES.includes(name))
    return invelCard(name);
  if (AZEAL_NAMES.includes(name))
    return azealCard(name);
  if (MARDE_NAMES.includes(name))
    return mardeCard(name);
  if (KYOKA_NAMES.includes(name))
    return kyokaCard(name);
  if (SILVER_NAMES.includes(name))
    return silverCard(name);
  if (JACKAL_NAMES.includes(name))
    return jackalFtCard(name);
  if (ICHIYA_NAMES.includes(name))
    return ichiyaCard(name);
  if (PORLYUSICA_NAMES.includes(name))
    return porlyusicaCard(name);
  if (KRIS_NAMES.includes(name))
    return krisCard(name);
  if (SUSIE_NAMES.includes(name))
    return susieCard(name);
  if (RALSEI_NAMES.includes(name))
    return ralseiCard(name);
  if (NOELLE_DR_NAMES.includes(name))
    return noelleDrCard(name);
  if (BERDLY_NAMES.includes(name))
    return berdlyCard(name);
  if (LANCER_NAMES.includes(name))
    return lancerCard(name);
  if (KINGDR_NAMES.includes(name))
    return kingDrCard(name);
  if (QUEENDR_NAMES.includes(name))
    return queenDrCard(name);
  if (JEVIL_NAMES.includes(name))
    return jevilCard(name);
  if (SEAM_NAMES.includes(name))
    return seamCard(name);
  if (ROUXLS_NAMES.includes(name))
    return rouxlsCard(name);
  if (SPAMTON_NAMES.includes(name))
    return spamtonCard(name);
  if (TENNA_NAMES.includes(name))
    return tennaCard(name);
  if (GERSON_NAMES.includes(name))
    return gersonCard(name);
  if (RUDY_NAMES.includes(name))
    return rudyCard(name);
  if (DESS_NAMES.includes(name))
    return dessCard(name);
  if (CAROL_NAMES.includes(name))
    return carolCard(name);
  if (TORIELDR_NAMES.includes(name))
    return torielDrCard(name);
  if (SANSDR_NAMES.includes(name))
    return sansDrCard(name);
  if (PAPYDR_NAMES.includes(name))
    return papyDrCard(name);
  if (UNDYDR_NAMES.includes(name))
    return undyDrCard(name);
  if (ALPHYSDR_NAMES.includes(name))
    return alphysDrCard(name);
  if (ASGOREDR_NAMES.includes(name))
    return asgoreDrCard(name);
  if (TEMMIE_NAMES.includes(name))
    return temmieCard(name);
  if (TASQUE_NAMES.includes(name))
    return tasqueCard(name);
  if (SWATCH_NAMES.includes(name))
    return swatchCard(name);
  if (RUDINN_NAMES.includes(name))
    return rudinnCard(name);
  if (HATHY_NAMES.includes(name))
    return hathyCard(name);
  if (JIGSAW_NAMES.includes(name))
    return jigsawCard(name);
  if (LANINO_NAMES.includes(name))
    return laninoCard(name);
  if (ELNINA_NAMES.includes(name))
    return elninaCard(name);
  if (KNIGHTDR_NAMES.includes(name))
    return knightDrCard(name);
  if (KAITO_NAMES.includes(name))
    return kaitoCard(name);
  if (ENTERGOLD_NAMES.includes(name))
    return entergoldCard(name);
  if (NAGARE_NAMES.includes(name))
    return nagareCard(name);
  if (DOMINATOR_NAMES.includes(name))
    return dominatorCard(name);
  if (DOMINIONDOLLAR_NAMES.includes(name))
    return dominiondollarCard(name);
  if (SENHB_NAMES.includes(name))
    return senhbCard(name);
  if (JUSTICEHB_NAMES.includes(name))
    return justicehbCard(name);
  if (FUKUTA_NAMES.includes(name))
    return fukutaCard(name);
  if (ROKUTA_NAMES.includes(name))
    return rokutaCard(name);
  if (SAKURAHB_NAMES.includes(name))
    return sakurahbCard(name);
  if (MONEYGHOST_NAMES.includes(name))
    return moneyghostCard(name);
  if (BISONHB_NAMES.includes(name))
    return bisonhbCard(name);
  if (SAMURAIBLUE_NAMES.includes(name))
    return samuraiblueCard(name);
  if (SHINOBIHB_NAMES.includes(name))
    return shinobihbCard(name);
  if (DARKGOLD_NAMES.includes(name))
    return darkgoldCard(name);
  if (MONEYGOD_NAMES.includes(name))
    return moneygodCard(name);
  if (PIRATESGOLD_NAMES.includes(name))
    return piratesgoldCard(name);
  if (WESTERNKID_NAMES.includes(name))
    return westernkidCard(name);
  if (MAGICSTAR_NAMES.includes(name))
    return magicstarCard(name);
  if (DOCTORMONEY_NAMES.includes(name))
    return doctormoneyCard(name);
  if (CHEFGOLD_NAMES.includes(name))
    return chefgoldCard(name);
  if (SPACEHERO_NAMES.includes(name))
    return spaceheroCard(name);
  if (TIGERHERO_NAMES.includes(name))
    return tigerheroCard(name);
  if (QUEENROSE_NAMES.includes(name))
    return queenroseCard(name);
  if (DRAGONBANKER_NAMES.includes(name))
    return dragonbankerCard(name);
  if (EMMA_PN_NAMES.includes(name))
    return emmaPnCard(name);
  if (NORMAN_NAMES.includes(name))
    return normanCard(name);
  if (RAY_NAMES.includes(name))
    return rayCard(name);
  if (DONPN_NAMES.includes(name))
    return donPnCard(name);
  if (GILDA_NAMES.includes(name))
    return gildaCard(name);
  if (PHIL_PN_NAMES.includes(name))
    return philPnCard(name);
  if (CONNIE_NAMES.includes(name))
    return connieCard(name);
  if (ANNAPN_NAMES.includes(name))
    return annaPnCard(name);
  if (NAT_NAMES.includes(name))
    return natCard(name);
  if (THOMA_NAMES.includes(name))
    return thomaCard(name);
  if (LANNION_NAMES.includes(name))
    return lannionCard(name);
  if (ISABELLA_NAMES.includes(name))
    return isabellaCard(name);
  if (KRONE_NAMES.includes(name))
    return kroneCard(name);
  if (SARAH_NAMES.includes(name))
    return sarahCard(name);
  if (JEMIMA_NAMES.includes(name))
    return jemimaCard(name);
  if (DOMINIC_NAMES.includes(name))
    return dominicCard(name);
  if (ALICIA_NAMES.includes(name))
    return aliciaCard(name);
  if (YVETTE_NAMES.includes(name))
    return yvetteCard(name);
  if (MARK_NAMES.includes(name))
    return markPnCard(name);
  if (ROSSI_NAMES.includes(name))
    return rossiCard(name);
  if (SHELLY_NAMES.includes(name))
    return shellyCard(name);
  if (YUUGO_NAMES.includes(name))
    return yuugoCard(name);
  if (LUCAS_NAMES.includes(name))
    return lucasCard(name);
  if (SONJU_NAMES.includes(name))
    return sonjuCard(name);
  if (MUJIKA_NAMES.includes(name))
    return mujikaCard(name);
  if (LEWIS_NAMES.includes(name))
    return lewisCard(name);
  if (BAYON_NAMES.includes(name))
    return bayonCard(name);
  if (NOUS_NAMES.includes(name))
    return nousCard(name);
  if (NOUMA_NAMES.includes(name))
    return noumaCard(name);
  if (LUCE_NAMES.includes(name))
    return lucePnCard(name);
  if (DAMDIN_NAMES.includes(name))
    return damdinCard(name);
  if (PALVUS_NAMES.includes(name))
    return palvusCard(name);
  if (PUPO_NAMES.includes(name))
    return pupoCard(name);
  if (DOZZA_NAMES.includes(name))
    return dozzaCard(name);
  if (LEGRAVALIMA_NAMES.includes(name))
    return legravalimaCard(name);
  if (GIRAN_NAMES.includes(name))
    return giranCard(name);
  if (PETER_NAMES.includes(name))
    return peterCard(name);
  if (JAMES_NAMES.includes(name))
    return jamesCard(name);
  if (ANDREW_NAMES.includes(name))
    return andrewCard(name);
  if (SMEE_NAMES.includes(name))
    return smeeCard(name);
  if (VINCENT_NAMES.includes(name))
    return vincentCard(name);
  if (CISLO_NAMES.includes(name))
    return cisloCard(name);
  if (BARBARA_NAMES.includes(name))
    return barbaraCard(name);
  if (ZAZIE_NAMES.includes(name))
    return zazieCard(name);
  if (HAYATO_NAMES.includes(name))
    return hayatoPnCard(name);
  if (JIN_NAMES.includes(name))
    return jinCard(name);
  if (AYSHE_NAMES.includes(name))
    return aysheCard(name);
  if (OLIVER_NAMES.includes(name))
    return oliverCard(name);
  if (ZACKPN_NAMES.includes(name))
    return zackPnCard(name);
  if (GILLIAN_NAMES.includes(name))
    return gillianCard(name);
  if (NIGEL_NAMES.includes(name))
    return nigelCard(name);
  if (VIOLET_NAMES.includes(name))
    return violetCard(name);
  if (SONYA_NAMES.includes(name))
    return sonyaCard(name);
  if (THEO_NAMES.includes(name))
    return theoCard(name);
  if (ADAM_NAMES.includes(name))
    return adamCard(name);
  if (SANDY_NAMES.includes(name))
    return sandyCard(name);
  if (PAULA_NAMES.includes(name))
    return paulaCard(name);
  if (HELENA_NAMES.includes(name))
    return helenaCard(name);
  if (YVERK_NAMES.includes(name))
    return yverkCard(name);
  if (ANONOKATA_NAMES.includes(name))
    return anonokataCard(name);
  if (RUDEUS_NAMES.includes(name))
    return rudeusCard(name);
  if (ROXY_NAMES.includes(name))
    return roxyCard(name);
  if (SYLPHY_NAMES.includes(name))
    return sylphyCard(name);
  if (ERIS_NAMES.includes(name))
    return erisCard(name);
  if (PAUL_NAMES.includes(name))
    return paulCard(name);
  if (ZENITH_NAMES.includes(name))
    return zenithCard(name);
  if (LILIA_NAMES.includes(name))
    return liliaCard(name);
  if (NORN_NAMES.includes(name))
    return nornCard(name);
  if (AISHA_NAMES.includes(name))
    return aishaCard(name);
  if (RUIJERD_NAMES.includes(name))
    return ruijerdCard(name);
  if (GHISLAINE_NAMES.includes(name))
    return ghislaineCard(name);
  if (ORSTED_NAMES.includes(name))
    return orstedCard(name);
  if (HITOGAMI_NAMES.includes(name))
    return hitogamiCard(name);
  if (PERUGIUS_NAMES.includes(name))
    return perugiusCard(name);
  if (BADIGADI_NAMES.includes(name))
    return badigadiCard(name);
  if (ATOFE_NAMES.includes(name))
    return atofeCard(name);
  if (KISHIRIKA_NAMES.includes(name))
    return kishirikaCard(name);
  if (ZANOBA_NAMES.includes(name))
    return zanobaCard(name);
  if (CLIFF_NAMES.includes(name))
    return cliffCard(name);
  if (LINIA_NAMES.includes(name))
    return liniaCard(name);
  if (PURSENA_NAMES.includes(name))
    return pursenaCard(name);
  if (NANAHOSHI_NAMES.includes(name))
    return nanahoshiCard(name);
  if (ARIEL_NAMES.includes(name))
    return arielCard(name);
  if (LUKE_NAMES.includes(name))
    return lukeCard(name);
  if (ELINALISE_NAMES.includes(name))
    return elinaliseCard(name);
  if (TALHAND_NAMES.includes(name))
    return talhandCard(name);
  if (SARAMT_NAMES.includes(name))
    return saraMtCard(name);
  if (SUZANNE_NAMES.includes(name))
    return suzanneCard(name);
  if (PATRICE_NAMES.includes(name))
    return patriceCard(name);
  if (MIMIR_NAMES.includes(name))
    return mimirCard(name);
  if (TIMOTHY_NAMES.includes(name))
    return timothyCard(name);
  if (JULIE_NAMES.includes(name))
    return julieCard(name);
  if (LAPLACE_NAMES.includes(name))
    return laplaceCard(name);
  if (GAL_NAMES.includes(name))
    return galCard(name);
  if (ISOLTE_NAMES.includes(name))
    return isolteCard(name);
  if (REIDA_NAMES.includes(name))
    return reidaCard(name);
  if (ALEK_NAMES.includes(name))
    return alekCard(name);
  if (NINA_NAMES.includes(name))
    return ninaCard(name);
  if (JINO_NAMES.includes(name))
    return jinoCard(name);
  if (SAUROS_NAMES.includes(name))
    return saurosCard(name);
  if (PHILIP_NAMES.includes(name))
    return philipCard(name);
  if (HILDA_NAMES.includes(name))
    return hildaCard(name);
  if (PAX_NAMES.includes(name))
    return paxCard(name);
  if (BENEDIKTE_NAMES.includes(name))
    return benedikteCard(name);
  if (ALMANFI_NAMES.includes(name))
    return alumanfiCard(name);
  if (SYLVARIL_NAMES.includes(name))
    return sylvarilCard(name);
  if (DARIUS_NAMES.includes(name))
    return dariusCard(name);
  if (GRAVEL_NAMES.includes(name))
    return gravelCard(name);
  if (PILEMON_NAMES.includes(name))
    return pilemonCard(name);
  if (LUCY_MT_NAMES.includes(name))
    return lucyMtCard(name);
  if (LARA_NAMES.includes(name))
    return laraCard(name);
  if (ARS_NAMES.includes(name))
    return arsCard(name);
  if (ZENZEN_NAMES.includes(name))
    return zenzenCard(name);
  if (MINITONA_NAMES.includes(name))
    return minitonaCard(name);
  if (ROX_NAMES.includes(name))
    return roxCard(name);
  if (ROKARI_NAMES.includes(name))
    return rokariCard(name);
  if (NAOFUMI_NAMES.includes(name))
    return naofumiCard(name);
  if (RAPHTALIA_NAMES.includes(name))
    return raphtaliaCard(name);
  if (FILO_NAMES.includes(name))
    return filoCard(name);
  if (MELTY_NAMES.includes(name))
    return meltyCard(name);
  if (MOTOYASU_NAMES.includes(name))
    return motoyasuCard(name);
  if (ITSUKI_NAMES.includes(name))
    return itsukiCard(name);
  if (REN_NAMES.includes(name))
    return renCard(name);
  if (MALTY_NAMES.includes(name))
    return maltyCard(name);
  if (AULTCRAY_NAMES.includes(name))
    return aultcrayCard(name);
  if (MIRELLIA_NAMES.includes(name))
    return mirelliaCard(name);
  if (ERHARD_NAMES.includes(name))
    return erhardCard(name);
  if (LARC_NAMES.includes(name))
    return larcCard(name);
  if (GLASS_NAMES.includes(name))
    return glassCard(name);
  if (THERIS_NAMES.includes(name))
    return therisCard(name);
  if (KIZUNA_NAMES.includes(name))
    return kizunaCard(name);
  if (RISHIA_NAMES.includes(name))
    return rishiaCard(name);
  if (ETHNOBALT_NAMES.includes(name))
    return ethnobaltCard(name);
  if (SAIN_NAMES.includes(name))
    return sainCard(name);
  if (RATO_NAMES.includes(name))
    return ratoCard(name);
  if (ECLAIR_NAMES.includes(name))
    return eclairCard(name);
  if (SADINA_NAMES.includes(name))
    return sadinaCard(name);
  if (ATLASH_NAMES.includes(name))
    return atlaCard(name);
  if (FOHL_NAMES.includes(name))
    return fohlCard(name);
  if (FITORIA_NAMES.includes(name))
    return fitoriaCard(name);
  if (GAELION_NAMES.includes(name))
    return gaelionCard(name);
  if (WYNDIA_NAMES.includes(name))
    return wyndiaCard(name);
  if (KEEL_NAMES.includes(name))
    return keelCard(name);
  if (IMIYA_NAMES.includes(name))
    return imiyaCard(name);
  if (KYO_NAMES.includes(name))
    return kyoCard(name);
  if (OST_NAMES.includes(name))
    return ostCard(name);
  if (REIKI_NAMES.includes(name))
    return reikiCard(name);
  if (TAKT_NAMES.includes(name))
    return taktCard(name);
  if (MEDIA_NAMES.includes(name))
    return mediaShCard(name);
  if (ELENA_SH_NAMES.includes(name))
    return elenaShCard(name);
  if (WITSU_NAMES.includes(name))
    return weltoCard(name);
  if (ROMINA_NAMES.includes(name))
    return rominaCard(name);
  if (CHRIS_NAMES.includes(name))
    return chrisCard(name);
  if (ALBERT_NAMES.includes(name))
    return albertCard(name);
  if (YOMOGI_NAMES.includes(name))
    return yomogiCard(name);
  if (KAZUKO_NAMES.includes(name))
    return kazukoCard(name);
  if (MURAMASA_NAMES.includes(name))
    return muramasaCard(name);
  if (SLAVE_NAMES.includes(name))
    return slaveCard(name);
  return null;
}
