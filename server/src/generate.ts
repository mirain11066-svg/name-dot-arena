// @ts-nocheck
// カード生成の入口。カードデータ本体は作品ごとに
// server/src/cards/ 配下のファイルへ分けてある（目次は
// cards/index.ts）。ここでは全作品ファイルを読み込んで
// 名前からカードを引く振り分けと、生成後の調整だけを行う。
// 対戦・召喚では常に全作品が読み込まれるため、どの作品の
// カードも対戦に反映される。
export * from "./card-core";
import {
CLASSES, CLOTHS, ELEMENTS, ELEMENT_COLORS, ELEMENT_EPITHETS, ELEMENT_SKILLS, EYES, HAIRS,
NEUTRAL_EPITHETS, RARITY_MULT, SKINS, clampHp, defenseForCard, formForName, hashName, mulberry32, pick,
normalizeRarity, remapOriginalRawHp, stripCardTextFields, remapRawHp, rollRarity, scalePinnedHp, sceneForElement, sushiKindForName
} from "./card-core";
import {
AIPOM_NAMES, AMBIPOM_NAMES, AMPHAROS_NAMES, ARIADOS_NAMES, AZUMARILL_NAMES, BAYLEEF_NAMES,
BELLOSSOM_NAMES, BLASTOISE_GMAX_NAMES, BLASTOISE_NAMES, BLISSEY_NAMES, CELEBI_NAMES, CHARIZARD_GMAX_NAMES, CHARIZARD_NAMES, CHARMANDER_NAMES,
CHARMELEON_NAMES, CHIKORITA_NAMES, CHINCHOU_NAMES, CLEFFA_NAMES, CORSOLA_NAMES, CROBAT_NAMES,
CROCONAW_NAMES, CYNDAQUIL_NAMES, DELIBIRD_NAMES, DONPHAN_NAMES, DUDUNSPARCE_NAMES,
DUNSPARCE_NAMES, ELEKID_NAMES, ENTEI_NAMES, ESPEON_NAMES, FARIGIRAF_NAMES, FERALIGATR_NAMES,
FLAAFFY_NAMES, FORRETRESS_NAMES, FURRET_NAMES, GCORSOLA_NAMES, GIRAFARIG_NAMES, GLIGAR_NAMES,
GLISCOR_NAMES, GRANBULL_NAMES, GSLOWKING_NAMES, HERACROSS_NAMES, HITMONTOP_NAMES,
HONCHKROW_NAMES, HOOH_NAMES, HOOTHOOT_NAMES, HOPPIP_NAMES, HOUNDOOM_NAMES, HOUNDOUR_NAMES,
HQWILFISH_NAMES, HSNEASEL_NAMES, IGGLYBUFF_NAMES, IVYSAUR_NAMES, JUMPLUFF_NAMES, KINGDRA_NAMES,
LANTURN_NAMES, LARVITAR_NAMES, LEDIAN_NAMES, LEDYBA_NAMES, LUGIA_NAMES, KANARI_NAMES, MAGBY_NAMES,
MAGCARGO_NAMES, MAMOSWINE_NAMES, MANTINE_NAMES, MAREEP_NAMES, MARILL_NAMES, MEGANIUM_NAMES,
MILTANK_NAMES, MISDREAVUS_NAMES, MISMAGIUS_NAMES, MURKROW_NAMES, NATU_NAMES, NOCTOWL_NAMES,
OCTILLERY_NAMES, OVERQWIL_NAMES, PHANPY_NAMES, PICHU_NAMES, PILOSWINE_NAMES, PINECO_NAMES,
POLITOED_NAMES, PORYGON2_NAMES, PORYGONZ_NAMES, PUPITAR_NAMES, PWOOPER_NAMES, QUAGSIRE_NAMES,
QUILAVA_NAMES, QWILFISH_NAMES, RAIKOU_NAMES, REMORAID_NAMES, SCIZOR_NAMES, SENTRET_NAMES,
SHUCKLE_NAMES, SKARMORY_NAMES, SKIPLOOM_NAMES, SLOWKING_NAMES, SLUGMA_NAMES, SMEARGLE_NAMES,
SMOOCHUM_NAMES, SNEASEL_NAMES, SNUBBULL_NAMES, SPINARAK_NAMES, SQUIRTLE_NAMES, STANTLER_NAMES,
SUDOWOODO_NAMES, SUICUNE_NAMES, SUNFLORA_NAMES, SUNKERN_NAMES, SWINUB_NAMES, TEDDIURSA_NAMES,
TOGEKISS_NAMES, TOGEPI_NAMES, TOGETIC_NAMES, TOTODILE_NAMES, TYPHLOSION_NAMES, TYRANITAR_NAMES,
TYROGUE_NAMES, UMBREON_NAMES, UNOWN_NAMES, URSALUNA_NAMES, URSARING_NAMES, VENUSAUR_GMAX_NAMES, VENUSAUR_NAMES,
WARTORTLE_NAMES, WEAVILE_NAMES, WOBBUFFET_NAMES, WOOPER_NAMES, WYRDEER_NAMES, XATU_NAMES,
YANMA_NAMES, YANMEGA_NAMES, bayleefCard, blastoiseCard, blastoiseGigantamaxCard, bulbasaurCard, charizardCard, charizardGigantamaxCard,
charmanderCard, charmeleonCard, chikoritaCard, croconawCard, cyndaquilCard, feraligatrCard,
furretCard, hoothootCard, ivysaurCard, ledybaCard, meganiumCard, noctowlCard, pikachuCard, pikachuGigantamaxCard, PIKACHU_GMAX_NAMES,
quilavaCard, satoshiCard, sentretCard, squirtleCard, totodileCard, typhlosionCard, venusaurCard, venusaurGigantamaxCard,
wartortleCard
} from "./cards/pokemon";
import {
aipomCard, ambipomCard, ampharosCard, ariadosCard, azumarillCard, bellossomCard,
chinchouCard, cleffaCard, crobatCard, flaaffyCard, hoppipCard, igglybuffCard, jumpluffCard,
lanturnCard, ledianCard, mareepCard, marillCard, natuCard, pichuCard, politoedCard, skiploomCard,
spinarakCard, sudowoodoCard, sunfloraCard, sunkernCard, togekissCard, togepiCard, togeticCard,
xatuCard
} from "./cards/pokemon-2";
import {
dudunsparceCard, dunsparceCard, espeonCard, farigirafCard, forretressCard, girafarigCard,
gligarCard, gliscorCard, granbullCard, gslowkingCard, honchkrowCard, hqwilfishCard,
misdreavusCard, mismagiusCard, murkrowCard, overqwilCard, pinecoCard, pwooperCard, quagsireCard,
qwilfishCard, scizorCard, slowkingCard, snubbullCard, umbreonCard, unownCard, wobbuffetCard,
wooperCard, yanmaCard, yanmegaCard
} from "./cards/pokemon-3";
import {
corsolaCard, delibirdCard, donphanCard, gcorsolaCard, heracrossCard, houndoomCard,
houndourCard, hsneaselCard, kingdraCard, magcargoCard, mamoswineCard, mantineCard, octilleryCard,
phanpyCard, piloswineCard, porygon2Card, porygonzCard, remoraidCard, shuckleCard, skarmoryCard,
slugmaCard, sneaselCard, stantlerCard, swinubCard, teddiursaCard, ursalunaCard, ursaringCard,
weavileCard, wyrdeerCard
} from "./cards/pokemon-4";
import {
GONAISHIN_NAMES, MATEO_NAMES, blisseyCard, celebiCard, elekidCard, enteiCard,
gonaishinCard, hitmontopCard, hoohCard, kanariCard, larvitarCard, lugiaCard, magbyCard, mateoCard,
miltankCard, pupitarCard, raikouCard, smeargleCard, smoochumCard, suicuneCard, tyranitarCard,
tyrogueCard
} from "./cards/pokemon-5";
import {
AKANE_NAMES, GENMA_NAMES, HABUROU_NAMES, HAPPOSAI_NAMES, MIORI_NAMES, MOUSSE_NAMES,
POMUKEN_NAMES, RANMAONNA_NAMES, RANMA_NAMES, RYOGA_NAMES, SHAMPOO_NAMES, TATEWAKI_NAMES,
UKYO_NAMES, akaneCard, genmaCard, haburouCard, happosaiCard, mioriCard, mousseCard, pomukenCard,
ranmaCard, ranmaonnaCard, ryogaCard, shampooCard, tatewakiCard, ukyoCard
} from "./cards/starter-trio-ranma";
import {
MARINA_NAMES, NAOKI_NAMES, SHIZUKA_NAMES, TAKOPI_NAMES, marinaCard, naokiCard,
shizukaCard, takopiCard
} from "./cards/takopi";
import {
ATOMIC_NAMES, BANG_NAMES, FUBUKI_NAMES, GAROU_NAMES, GENOS_NAMES, MUMEN_NAMES,
OPMKING_NAMES, TATSUMAKI_NAMES, atomicCard, bangCard, fubukiCard, garouCard, genosCard,
mumenCard, opmKingCard, tatsumakiCard
} from "./cards/onepunchman";
import {
ASUKA_NAMES, EVA01_NAMES, EVA02_NAMES, GENDO_NAMES, KAWORU_NAMES, MISATO_NAMES, REI_NAMES,
SHINJI_NAMES, asukaCard, eva01Card, eva02Card, gendoCard, kaworuCard, misatoCard, reiCard,
shinjiCard
} from "./cards/evangelion";
import {
HOUSHOU_NAMES, KIZUNAAI_NAMES, KORONE_NAMES, MIKO_NAMES, MITO_NAMES, PEKORA_NAMES,
SHIRAKAMI_NAMES, SUISEI_NAMES, houshouCard, kizunaaiCard, koroneCard, mikoCard, mitoCard,
pekoraCard, shirakamiCard, suiseiCard
} from "./cards/vtuber";
import {
HIDEYOSHI_NAMES, JACQUES_NAMES, JUBEI_NAMES, KAEDE_NAMES, NOBUNAGA_NAMES,
SAMANOSUKE_NAMES, hideyoshiCard, jacquesCard, jubeiCard, kaedeCard, nobunagaCard, samanosukeCard
} from "./cards/onimusha";
import {
FATALIS_NAMES, NARGACUGA_NAMES, RATHALOS_NAMES, RATHIAN_NAMES, TIGREX_NAMES,
ZINOGRE_NAMES, fatalisCard, nargacugaCard, rathalosCard, rathianCard, tigrexCard, zinogreCard
} from "./cards/monsterhunter";
import {
KAIDOU_NAMES, KUBOYASU_NAMES, NENDOU_NAMES, SAIKI_NAMES, TERUHASHI_NAMES, TORITSUKA_NAMES,
kaidouCard, kuboyasuCard, nendouCard, saikiCard, teruhashiCard, toritsukaCard
} from "./cards/saiki";
import {
DRACO_NAMES, DUMBLEDORE_NAMES, HAGRID_NAMES, HARRY_NAMES, HERMIONE_NAMES, NEVILLE_NAMES,
RON_NAMES, SNAPE_NAMES, VOLDEMORT_NAMES, dracoCard, dumbledoreCard, hagridCard, harryCard,
hermioneCard, nevilleCard, ronCard, snapeCard, voldemortCard
} from "./cards/harrypotter";
import {
GAOSHUN_NAMES, GYOKUYOU_NAMES, JINSHI_NAMES, MAOMAO_NAMES, RIFA_NAMES, RIHAKU_NAMES,
ROURAN_NAMES, SHAORAN_NAMES, gaoshunCard, gyokuyouCard, jinshiCard, maomaoCard, rifaCard,
rihakuCard, rouranCard, shaoranCard
} from "./cards/kusuriya";
import {
BOWSER_NAMES, DONKEYKONG_NAMES, KINOPIO_NAMES, LUIGI_NAMES, MARIO_NAMES, PEACH_NAMES,
WARIO_NAMES, YOSHI_NAMES, bowserCard, donkeykongCard, kinopioCard, luigiCard, marioCard,
peachCard, warioCard, yoshiCard
} from "./cards/mario";
import {
CHIIKAWA_NAMES, FURUHONYA_NAMES, HACHIWARE_NAMES, KURIMANJU_NAMES, MOMONGA_NAMES,
RAKKO_NAMES, SHISA_NAMES, USAGI_NAMES, chiikawaCard, furuhonyaCard, hachiwareCard, kurimanjuCard,
momongaCard, rakkoCard, shisaCard, usagiCard
} from "./cards/chiikawa";
import {
ARENA_NAMES, BARAMOS_NAMES, CLIFT_NAMES, ESTARK_NAMES, PISARO_NAMES, RYUOU_NAMES,
TERRY_NAMES, ZOMA_NAMES, arenaCard, baramosCard, cliftCard, estarkCard, pisaroCard, ryuouCard,
terryCard, zomaCard
} from "./cards/dragonquest";
import {
BEKI_NAMES, DRUM_NAMES, JAMINE_NAMES, KUROSU_NAMES, NOGI_NAMES, NOKORU_NAMES,
NOZAKI_NAMES, SHINJO_NAMES, bekiCard, drumCard, jamineCard, kurosuCard, nogiCard, nokoruCard,
nozakiCard, shinjoCard
} from "./cards/vivant";
import {
GANONDORF_NAMES, IMPA_NAMES, MIDNA_NAMES, MIPHA_NAMES, TETRA_NAMES, URBOSA_NAMES,
ZELDA_NAMES, ganondorfCard, impaCard, midnaCard, miphaCard, tetraCard, urbosaCard, zeldaCard
} from "./cards/zelda";
import {
AKARANGER_NAMES, ANLUCIA_NAMES, ANOKO_NAMES, ANPANMAN_NAMES, ANUBISPAL_NAMES, ARYLL_NAMES,
ATOM_NAMES, BAARU_NAMES, BAAYANE_NAMES, BAHIFUMI_NAMES, BAHINA_NAMES, BAHOSHINO_NAMES,
BAIKINMAN_NAMES, BAKABONPAPA_NAMES, BANERU_NAMES, BANONOMI_NAMES, BASERIKA_NAMES,
BASILOMORI_NAMES, BAYUUKA_NAMES, BOCCHI_NAMES, BOKOBLIN_NAMES, CAIM_NAMES, CHIBADENI_NAMES,
CHIHUBERT_NAMES, CHIJOLENTA_NAMES, CHILLET_NAMES, CHINOWAK_NAMES, CHIOCZY_NAMES, CHIRAFAL_NAMES,
CHUCHU_NAMES, CHUNLI_NAMES, CUREBLACK_NAMES, CUREBLOSSOM_NAMES, CUREWHITE_NAMES, DARUK_NAMES,
ESTELLA_NAMES, FATECU_NAMES, FATEEMIYA_NAMES, FATEGILGAMESH_NAMES, FATEJEANNE_NAMES,
FATEMEDEA_NAMES, FATERIN_NAMES, FATESABER_NAMES, FATESHIROU_NAMES, GANYU_NAMES, GIRORO_NAMES,
GOKAIRED_NAMES, GUARDIAN_NAMES, HATSUNEMIKU_NAMES, HINOX_NAMES, HYUZA_NAMES, JILL_NAMES,
JINKAZAMA_NAMES, KAFKA_NAMES, KAMAITORU_NAMES, KASUGAIGARASU_NAMES, KATOJUN_NAMES, KERORO_NAMES,
KIRYU_NAMES, KIYO_NAMES, KOHGA_NAMES, LAMBALL_NAMES, LIKO_NAMES, LIZALFOS_NAMES, LYNEL_NAMES,
MOBLIN_NAMES, MONIKA_NAMES, MONOKUMA_NAMES, NAEGI_NAMES, NATSUKIDDLC_NAMES, NEWT_NAMES,
NOBITA_NAMES, NYANKO_NAMES, ODE_NAMES, OOETAKAYUKI_NAMES, OSOMATSU_NAMES, PAIMON_NAMES,
PAPYRUS_NAMES, PURAH_NAMES, REVALI_NAMES, RIDERICHIGO_NAMES, RIDERKUUGA_NAMES, RIJU_NAMES,
RUTO_NAMES, RYU_NAMES, SANGO_NAMES, SANS_NAMES, SARIA_NAMES, SAYORI_NAMES, SHADOWMOON_NAMES,
SHEIK_NAMES, SHINCHAN_NAMES, SHINEHARU_NAMES, SHINEKYOKA_NAMES, SHIROGANE_NAMES, SIDON_NAMES,
STITCH_NAMES, SUDA_NAMES, TALUS_NAMES, TANJIRO_NAMES, TANKNEKO_NAMES, TEBA_NAMES, THOR_NAMES,
TITANNEKO_NAMES, TYRANT_NAMES, XENOFEI_NAMES, XENOFIORA_NAMES, XENOMIO_NAMES, XENOMITHRA_NAMES,
XENONOAH_NAMES, XENOPYRA_NAMES, XENOREX_NAMES, XENOSHULK_NAMES, YOROI_NAMES, YUNOBO_NAMES,
YURIDDLC_NAMES, akarangerCard, anluciaCard, anokoCard, anpanmanCard, anubispalCard, aryllCard,
atomCard, baaruCard, baayaneCard, bahifumiCard, bahinaCard, bahoshinoCard, baikinmanCard,
bakabonpapaCard, baneruCard, banonomiCard, baserikaCard, basilomoriCard, bayuukaCard, bocchiCard,
bokoblinCard, caimCard, chibadeniCard, chihubertCard, chijolentaCard, chilletCard, chinowakCard,
chioczyCard, chirafalCard, chuchuCard, chunliCard, cureblackCard, cureblossomCard, curewhiteCard,
darukCard, estellaCard, fatecuCard, fateemiyaCard, fategilgameshCard, fatejeanneCard,
fatemedeaCard, faterinCard, fatesaberCard, fateshirouCard, ganyuCard, giroroCard, gokairedCard,
guardianCard, hatsunemikuCard, hinoxCard, hyuzaCard, jillCard, jinkazamaCard, kafkaCard,
kamaitoruCard, kasugaigarasuCard, katojunCard, keroroCard, kiryuCard, kiyoCard, kohgaCard,
lamballCard, likoCard, lizalfosCard, lynelCard, moblinCard, monikaCard, monokumaCard, naegiCard,
natsukiddlcCard, newtCard, nobitaCard, nyankoCard, odeCard, ooetakayukiCard, osomatsuCard,
paimonCard, papyrusCard, purahCard, revaliCard, riderichigoCard, riderkuugaCard, rijuCard,
rutoCard, ryuCard, sangoCard, sansCard, sariaCard, sayoriCard, shadowmoonCard, sheikCard,
shinchanCard, shineharuCard, shinekyokaCard, shiroganeCard, sidonCard, stitchCard, sudaCard,
talusCard, tanjiroCard, tanknekoCard, tebaCard, thorCard, titannekoCard, tyrantCard, xenofeiCard,
xenofioraCard, xenomioCard, xenomithraCard, xenonoahCard, xenopyraCard, xenorexCard,
xenoshulkCard, yoroiCard, yunoboCard, yuriddlcCard
} from "./cards/zelda-2";
import {
EISEI_NAMES, KANKI_NAMES, KARYOUTEN_NAMES, KYOUKAI_NAMES, OUKI_NAMES, RIBOKU_NAMES,
SHIN_NAMES, YOUTANWA_NAMES, eiseiCard, kankiCard, karyoutenCard, kyoukaiCard, oukiCard,
ribokuCard, shinCard, youtanwaCard
} from "./cards/kingdom";
import {
ASIRPA_NAMES, HIJIKATA_NAMES, OGATA_NAMES, SHIRAISHI_NAMES, SUGIMOTO_NAMES,
TANIGAKI_NAMES, TSUKISHIMA_NAMES, TSURUMI_NAMES, asirpaCard, hijikataCard, ogataCard,
shiraishiCard, sugimotoCard, tanigakiCard, tsukishimaCard, tsurumiCard
} from "./cards/goldenkamuy";
import {
CHROME_NAMES, GENDC_NAMES, KOHAKU_NAMES, RYUSUI_NAMES, SENKU_NAMES, TAIJU_NAMES,
TSUKASA_NAMES, YUZURIHA_NAMES, chromeCard, gendcCard, kohakuCard, ryusuiCard, senkuCard,
taijuCard, tsukasaCard, yuzurihaCard
} from "./cards/drstone";
import {
BENIMARU_NAMES, GOBUTA_NAMES, HAKUROU_NAMES, MILIM_NAMES, RANGA_NAMES, RIMURU_NAMES,
SHION_NAMES, SHUNA_NAMES, SOUEI_NAMES, VELDORA_NAMES, benimaruCard, gobutaCard, hakurouCard,
milimCard, rangaCard, rimuruCard, shionCard, shunaCard, soueiCard, veldoraCard
} from "./cards/slime";
import {
AQUA_NAMES, DARKNESSKS_NAMES, ERISKS_NAMES, KAZUMA_NAMES, MEGUMIN_NAMES, VANIR_NAMES,
WIZ_NAMES, YUNYUN_NAMES, aquaCard, darknessksCard, erisksCard, kazumaCard, meguminCard,
vanirCard, wizCard, yunyunCard
} from "./cards/konosuba";
import {
BEATRICE_NAMES, ECHIDNA_NAMES, EMILIA_NAMES, FELT_NAMES, PUCK_NAMES, RAM_NAMES,
REINHART_NAMES, REM_NAMES, ROSWAAL_NAMES, SUBARU_NAMES, beatriceCard, echidnaCard, emiliaCard,
feltCard, puckCard, ramCard, reinhartCard, remCard, roswaalCard, subaruCard
} from "./cards/rezero";
import {
AMEMIYA_NAMES, APHRODI_NAMES, ATSUYA_NAMES, BURN_NAMES, DAISUKE_NAMES, DESARM_NAMES,
DOMON_NAMES, ENDO_NAMES, FEI_NAMES, FUBUKIIE_NAMES, FUDO_NAMES, GAZELLE_NAMES, GENDA_NAMES,
GOENJI_NAMES, HAKURYU_NAMES, HAMANO_NAMES, HANDA_NAMES, HIROTO_NAMES, IBUKI_NAMES,
ICHINOSE_NAMES, KABEYAMA_NAMES, KAGEYAMA_NAMES, KANON_NAMES, KARIYA_NAMES, KAZEMARU_NAMES,
KIDO_NAMES, KIRINO_NAMES, KURAMA_NAMES, KURIMATSU_NAMES, KUSAKA_NAMES, MANABE_NAMES,
MATATAGI_NAMES, MEGANE_NAMES, MIDORIKAWA_NAMES, MINAHO_NAMES, NANOBANA_NAMES, NISHIZONO_NAMES,
SAKUMA_NAMES, SANGOKU_NAMES, SHINDO_NAMES, SHORINJI_NAMES, SOMEOKA_NAMES, TACHIMUKAI_NAMES,
TENMA_NAMES, TETSUKADO_NAMES, TOBITAKA_NAMES, TORAMARU_NAMES, TSUNAMIIE_NAMES, TSURUGI_NAMES,
YUKIMURA_NAMES, amemiyaCard, aphrodiCard, atsuyaCard, burnCard, daisukeCard, desarmCard,
domonCard, endoCard, feiCard, fubukiieCard, fudoCard, gazelleCard, gendaCard, goenjiCard,
hakuryuCard, hamanoCard, handaCard, hirotoCard, ibukiCard, ichinoseCard, kabeyamaCard,
kageyamaCard, kanonCard, kariyaCard, kazemaruCard, kidoCard, kirinoCard, kuramaCard,
kurimatsuCard, kusakaCard, manabeCard, matatagiCard, meganeCard, midorikawaCard, minahoCard,
nanobanaCard, nishizonoCard, sakumaCard, sangokuCard, shindoCard, shorinjiCard, someokaCard,
tachimukaiCard, tenmaCard, tetsukadoCard, tobitakaCard, toramaruCard, tsunamiieCard, tsurugiCard,
yukimuraCard
} from "./cards/inazuma";
import {
ACHILLES_NAMES, AMILBX_NAMES, ASUKALBX_NAMES, BAN_NAMES, ELYSION_NAMES, EMPERORLBX_NAMES,
GOUDA_NAMES, HIRO_NAMES, ICARUS_NAMES, JEANNED_NAMES, JESSICA_NAMES, JUNICHIRO_NAMES,
KAIDOJIN_NAMES, KAZUYALBX_NAMES, LUCIFERLBX_NAMES, MINERVA_NAMES, ODINLBX_NAMES, PANDORA_NAMES,
PERSEUS_NAMES, RANLBX_NAMES, SENDO_NAMES, TRITON_NAMES, YAGAMI_NAMES, ZAIZEN_NAMES, ZENON_NAMES,
achillesCard, amilbxCard, asukalbxCard, banCard, elysionCard, emperorlbxCard, goudaCard,
hiroCard, icarusCard, jeannedCard, jessicaCard, junichiroCard, kaidojinCard, kazuyalbxCard,
luciferlbxCard, minervaCard, odinlbxCard, pandoraCard, perseusCard, ranlbxCard, sendoCard,
tritonCard, yagamiCard, zaizenCard, zenonCard
} from "./cards/danball";
import {
ATSUGARURU_NAMES, BAKUROBAA_NAMES, BUSHINYAN_NAMES, DARKNYAN_NAMES, DIAMONDNYAN_NAMES,
EMERALDNYAN_NAMES, ENMA_NAMES, FUBUKIHIME_NAMES, FUMICHAN_NAMES, GABUNYAN_NAMES, GAMAN_NAMES,
GOLDNYAN_NAMES, GURERURIN_NAMES, HANAKOSAN_NAMES, HIKIKOUMORI_NAMES, HIMOJII_NAMES,
HITOTSUME_NAMES, INAHO_NAMES, IRAIRA_NAMES, KABUKIROID_NAMES, KANCHI_NAMES, KANPOKU_NAMES,
KARAKASA_NAMES, KOMAJIRO_NAMES, KOMASAN_NAMES, KONBUSAN_NAMES, KUMAYW_NAMES, KYUBI_NAMES,
MEKABUCHAN_NAMES, MERAMELION_NAMES, MERAMERA_NAMES, MUDAZUKAI_NAMES, NAMAHAGE_NAMES,
NOGAPPA_NAMES, NURARIHYON_NAMES, OROCHIYW_NAMES, POKAPOKA_NAMES, ROBONYAN_NAMES,
ROKUROKUBI_NAMES, RUBINYAN_NAMES, SAMUGARI_NAMES, SAPPHIRNYAN_NAMES, SHISHIKOMA_NAMES,
SHUTENDOJI_NAMES, TOHOHOGISU_NAMES, TOPANYAN_NAMES, TSUCHIGUMO_NAMES, USAPYON_NAMES,
WAKAMEKUN_NAMES, atsugaruruCard, bakurobaaCard, bushinyanCard, darknyanCard, diamondnyanCard,
emeraldnyanCard, enmaCard, fubukihimeCard, fumichanCard, gabunyanCard, gamanCard, goldnyanCard,
gurerurinCard, hanakosanCard, hikikoumoriCard, himojiiCard, hitotsumeCard, inahoCard, irairaCard,
kabukiroidCard, kanchiCard, kanpokuCard, karakasaCard, komajiroCard, komasanCard, konbusanCard,
kumaywCard, kyubiCard, mekabuchanCard, meramelionCard, merameraCard, mudazukaiCard, namahageCard,
nogappaCard, nurarihyonCard, orochiywCard, pokapokaCard, robonyanCard, rokurokubiCard,
rubinyanCard, samugariCard, sapphirnyanCard, shishikomaCard, shutendojiCard, tohohogisuCard,
topanyanCard, tsuchigumoCard, usapyonCard, wakamekunCard
} from "./cards/yokaiwatch";
import {
ANDROID16_NAMES, ANDROID17_NAMES, ANDROID18_NAMES, ANDROID19_NAMES, ANDROID21_NAMES,
ANDROID8_NAMES, BARDOCK_NAMES, BEERUS_NAMES, BLACKDB_NAMES, BLUEDB_NAMES, BOJACK_NAMES,
BOTAMO_NAMES, BRA_NAMES, BROLY_NAMES, BULMA_NAMES, BURTER_NAMES, BUU_NAMES, CABBA_NAMES,
CAULIFLA_NAMES, CELL_NAMES, CHAMPA_NAMES, CHEELAI_NAMES, CHIAOTZU_NAMES, CHICHI_NAMES,
COLDDB_NAMES, COOLER_NAMES, CUI_NAMES, DAISHINKAN_NAMES, DENDE_NAMES, DODORIA_NAMES, DYSPO_NAMES,
ELEC_NAMES, ENMADB_NAMES, FREEZA_NAMES, FROST_NAMES, FUSEDZAMASU_NAMES, GERO_NAMES, GINE_NAMES,
GINYU_NAMES, GOGETA_NAMES, GOHAN_NAMES, GOKUBLACK_NAMES, GOTENKS_NAMES, GOTEN_NAMES,
GOWASU_NAMES, GRANOLAH_NAMES, GULDO_NAMES, GYUMAO_NAMES, HIT_NAMES, JANEMBA_NAMES, JEICE_NAMES,
JIREN_NAMES, KAIOSHIN_NAMES, KAIOU_NAMES, KALE_NAMES, KAMI_NAMES, KARIN_NAMES, KRILLIN_NAMES,
LEMO_NAMES, LUNCH_NAMES, MAGETTA_NAMES, MAIDB_NAMES, MEERUS_NAMES, METALLIC_NAMES, MORO_NAMES,
MURASAKI_NAMES, NAPPA_NAMES, OOLONG_NAMES, PAN_NAMES, PARAGUS_NAMES, PICCOLO_NAMES, PILAF_NAMES,
POPO_NAMES, PUAR_NAMES, RADITZ_NAMES, RECOOME_NAMES, REDDB_NAMES, ROSHI_NAMES, ROUKAIOU_NAMES,
SATAN_NAMES, SERIPA_NAMES, SHU_NAMES, SLUGDB_NAMES, TAOPAIPAI_NAMES, TENSHINHAN_NAMES,
TOMA_NAMES, TOPPO_NAMES, TRUNKS_NAMES, TSURUSENNIN_NAMES, TURLES_NAMES, UUB_NAMES, VADOS_NAMES,
VEGETA_NAMES, VEGETTO_NAMES, VIDEL_NAMES, WHIS_NAMES, YAMCHA_NAMES, ZAMASU_NAMES, ZARBON_NAMES,
ZENO_NAMES, android16Card, android17Card, android18Card, android19Card, android21Card,
android8Card, bardockCard, beerusCard, blackdbCard, bluedbCard, bojackCard, botamoCard, braCard,
brolyCard, bulmaCard, burterCard, buuCard, cabbaCard, cauliflaCard, cellCard, champaCard,
cheelaiCard, chiaotzuCard, chichiCard, colddbCard, coolerCard, cuiCard, daishinkanCard,
dendeCard, dodoriaCard, dyspoCard, elecCard, enmadbCard, freezaCard, frostCard, fusedzamasuCard,
geroCard, gineCard, ginyuCard, gogetaCard, gohanCard, gokublackCard, gotenCard, gotenksCard,
gowasuCard, granolahCard, guldoCard, gyumaoCard, hitCard, janembaCard, jeiceCard, jirenCard,
kaioshinCard, kaiouCard, kaleCard, kamiCard, karinCard, krillinCard, lemoCard, lunchCard,
magettaCard, maidbCard, meerusCard, metallicCard, moroCard, murasakiCard, nappaCard, oolongCard,
panCard, paragusCard, piccoloCard, pilafCard, popoCard, puarCard, raditzCard, recoomeCard,
reddbCard, roshiCard, roukaiouCard, satanCard, seripaCard, shuCard, slugdbCard, taopaipaiCard,
tenshinhanCard, tomaCard, toppoCard, trunksCard, tsurusenninCard, turlesCard, uubCard, vadosCard,
vegetaCard, vegettoCard, videlCard, whisCard, yamchaCard, zamasuCard, zarbonCard, zenoCard
} from "./cards/dragonball";
import {
AGASA_NAMES, AKAI_NAMES, AMURO_NAMES, CONAN_NAMES, GIN_NAMES, HAIBARA_NAMES, HEIJI_NAMES,
KAITOKID_NAMES, KAZUHA_NAMES, KOGORO_NAMES, MORIRAN_NAMES, SERA_NAMES, SHINICHI_NAMES,
SONOKO_NAMES, VERMOUTH_NAMES, agasaCard, akaiCard, amuroCard, conanCard, ginCard, haibaraCard,
heijiCard, kaitokidCard, kazuhaCard, kogoroCard, moriranCard, seraCard, shinichiCard, sonokoCard,
vermouthCard
} from "./cards/conan";
import {
ASTA_NAMES, CHARMY_NAMES, FINRAL_NAMES, GAUCHE_NAMES, GORDON_NAMES, JULIUS_NAMES,
LUCKBC_NAMES, MAGNA_NAMES, MIMOSA_NAMES, NOELLE_NAMES, VANESSA_NAMES, VANGEANCE_NAMES,
YAMI_NAMES, YUNO_NAMES, ZORA_NAMES, astaCard, charmyCard, finralCard, gaucheCard, gordonCard,
juliusCard, luckbcCard, magnaCard, mimosaCard, noelleCard, vanessaCard, vangeanceCard, yamiCard,
yunoCard, zoraCard
} from "./cards/blackclover";
import {
ACE_NAMES, AIGIS_NAMES, AKIHIKO_SANADA_NAMES, ALVIDA_NAMES, APOO_NAMES, ARLONG_NAMES,
ATLUSCU_NAMES, BARTOLOMEO_NAMES, BECKMAN_NAMES, BELLAMY_NAMES, BIGMOM_NAMES, BONKURE_NAMES,
BONNEY_NAMES, BROOK_NAMES, BRUNO_NAMES, BUGGY_NAMES, BURGESS_NAMES, CAMIE_NAMES, CAPONE_NAMES,
CARROT_NAMES, CAVENDISH_NAMES, CHOPPER_NAMES, COBY_NAMES, CORAZON_NAMES, CRACKER_NAMES,
CROCODILE_NAMES, DAZ_NAMES, DENJIRO_NAMES, DOFLAMINGO_NAMES, DRAKE_NAMES, ELESA_NAMES,
ENEL_NAMES, EN_NAMES, FRANKY_NAMES, FUUKA_YAMAGISHI_NAMES, GAIMON_NAMES, GARP_NAMES, GINOP_NAMES,
HACHIOP_NAMES, HANCOCK_NAMES, HANNYABAL_NAMES, HAWKINS_NAMES, HEAVYPOKEY_NAMES, HELMEPPO_NAMES,
HINA_NAMES, INAZUMA_NAMES, IVANKOV_NAMES, JINBE_NAMES, JOZU_NAMES, JUNPEI_IORI_NAMES,
KAIDO_NAMES, PICA_NAMES, KAKU_NAMES, KALIFA_NAMES, KAMOSHIDAMAN_NAMES, KAMOSHIDA_NAMES, KATAKURI_NAMES,
KEN_AMADA_NAMES, KIDOP_NAMES, KILLER_NAMES, KINEMON_NAMES, KIZARU_NAMES, KOROMARU_NAMES,
KRIEG_NAMES, KUMA_NAMES, KUROOP_NAMES, KUZAN_NAMES, LAFITTE_NAMES, LAW_NAMES, LUCCI_NAMES,
LUFFY_NAMES, MAGELLAN_NAMES, MARCO_NAMES, MIHAWK_NAMES, MITSURU_KIRIJO_NAMES, MOMONOSUKE_NAMES,
MORIA_NAMES, MYAKUMYAKU_NAMES, NAMI_NAMES, NYXCORE_NAMES, ODEN_NAMES, OPJACK_NAMES, OPKING_NAMES,
OPQUEEN_NAMES, PEDRO_NAMES, PERONA_NAMES, PEROSPERO_NAMES, PUDDING_NAMES, RAYLEIGH_NAMES,
REBECCA_NAMES, RIKYU_NAMES, ROBIN_NAMES, SABO_NAMES, SAKAZUKI_NAMES, SANJI_NAMES, SENGOKU_NAMES,
SHAKKY_NAMES, SHANKS_NAMES, SHIMARIN_NAMES, SHINJIRO_ARAGAKI_NAMES, SHIRAHOSHI_NAMES,
SHIRYU_NAMES, SKYLA_NAMES, SMOKER_NAMES, SMOOTHIE_NAMES, SPANDAM_NAMES, SUNSUN_NAMES,
TASHIGI_NAMES, TEACH_NAMES, TSURUOP_NAMES, UROUGE_NAMES, USOPP_NAMES, VISTA_NAMES, VIVI_NAMES,
VOLCANION_SP_NAMES, WHITEBEARD_NAMES, WIPER_NAMES, YALDABAOTH_NAMES, YAMATO_NAMES, YASOPP_NAMES,
YUKARI_TAKEBA_NAMES, ZEFF_NAMES, ZORO_NAMES, aceCard, aigisCard, akihikoSanadaCard, alvidaCard,
apooCard, arlongCard, atluscuchulainnCard, bartolomeoCard, beckmanCard, bellamyCard, bigmomCard,
bonkureCard, bonneyCard, brookCard, brunoCard, buggyCard, burgessCard, camieCard, caponeCard,
carrotCard, cavendishCard, chopperCard, cobyCard, corazonCard, crackerCard, crocodileCard,
dazCard, denjiroCard, doflamingoCard, drakeCard, elesaCard, enCard, enelCard, frankyCard,
fuukaYamagishiCard, gaimonCard, garpCard, ginopCard, hachiopCard, hancockCard, hannyabalCard,
hawkinsCard, heavypokeyCard, helmeppoCard, hinaCard, inazumaCard, ivankovCard, jinbeCard,
jozuCard, junpeiIoriCard, kaidoCard, picaCard, kakuCard, kalifaCard, kamoshidaCard, kamoshidamanCard,
katakuriCard, kenAmadaCard, kidopCard, killerCard, kinemonCard, kizaruCard, koromaruCard,
kriegCard, kumaCard, kuroopCard, kuzanCard, lafitteCard, lawCard, lucciCard, luffyCard,
magellanCard, marcoCard, mihawkCard, mitsuruKirijoCard, momonosukeCard, moriaCard,
myakumyakuCard, namiCard, nyxcoreCard, odenCard, opjackCard, opkingCard, opqueenCard, pedroCard,
peronaCard, perosperoCard, puddingCard, rayleighCard, rebeccaCard, rikyuCard, robinCard,
saboCard, sakazukiCard, sanjiCard, sengokuCard, shakkyCard, shanksCard, shimarinCard,
shinjiroAragakiCard, shirahoshiCard, shiryuCard, skylaCard, smokerCard, smoothieCard,
spandamCard, sunsunCard, tashigiCard, teachCard, tsuruopCard, urougeCard, usoppCard, vistaCard,
viviCard, volcanionSpCard, whitebeardCard, wiperCard, yaldabaothCard, yamatoCard, yasoppCard,
yukariTakebaCard, zeffCard, zoroCard
} from "./cards/onepiece";
import {
CSMAKI_NAMES, CSMASA_NAMES, CSMCURSE_NAMES, CSMDARKNESS_NAMES, CSMDEATH_NAMES,
CSMDENJI_NAMES, CSMETERNITY_NAMES, CSMFALLING_NAMES, CSMFAMINE_NAMES, CSMFIRE_NAMES,
CSMFOX_NAMES, CSMFUMIKO_NAMES, CSMFUSHI_NAMES, CSMFUTURE_NAMES, CSMGHOST_NAMES, CSMGUN_NAMES,
CSMHELL_NAMES, CSMHIMENO_NAMES, CSMKISHIBE_NAMES, CSMKOBENI_NAMES, CSMKUROSE_NAMES,
CSMMADOKA_NAMES, CSMMAKIMA_NAMES, CSMPOCHITA_NAMES, CSMPOWER_NAMES, CSMPUNISHMENT_NAMES,
CSMREZE_NAMES, CSMSANTA_NAMES, CSMTANAKA_NAMES, CSMTENDO_NAMES, HGKOBATO_NAMES, HGKODAKA_NAMES,
HGRICA_NAMES, HGSENA_NAMES, HGYOZORA_NAMES, HGYUKIMURA_NAMES, OGEBINA_NAMES, OGHARUNO_NAMES,
OGHAYAMA_NAMES, OGHIKIGAYA_NAMES, OGHIRATSUKA_NAMES, OGISSHIKI_NAMES, OGKAWASAKI_NAMES,
OGKOMACHI_NAMES, OGMIURA_NAMES, OGORIMOTO_NAMES, OGSAGAMI_NAMES, OGSHIROMEGURI_NAMES,
OGTAISHI_NAMES, OGTOBE_NAMES, OGTOTSUKA_NAMES, OGTSURUMI_NAMES, OGYUIGAHAMA_NAMES,
OGYUKINOSHITA_NAMES, OGZAIMOKUZA_NAMES, OMAI_NAMES, OMGRANDMA_NAMES, OMGRANDPA_NAMES,
OMKAGAMI_NAMES, OMNANAKO_NAMES, OMODA_NAMES, OMORIE_NAMES, OMRINKODAD_NAMES, OMRINKOMOM_NAMES,
OMRINKO_NAMES, OMSUNADAD_NAMES, OMSUNAGAWA_NAMES, OMSUNAMOM_NAMES, OMTAKEO_NAMES, OMTANAKA_NAMES,
OMYUKIKA_NAMES, OMYURIKO_NAMES, OMYUTAKA_NAMES, P5CHIHAYA_NAMES, P5HENCHMAN_NAMES,
P5HIFUMI_NAMES, P5IWAI_NAMES, P5KANESHIRO_NAMES, P5MADARAME_NAMES, P5OKUMURA_NAMES,
P5PALACEKAMOSHIDA_NAMES, P5SHADOWAKECHI_NAMES, P5SHADOWSAE_NAMES, P5SHIDO_NAMES, P5SHINYA_NAMES,
P5YOSHIDA_NAMES, PEBALTA_NAMES, PEBARE_NAMES, PECHILDMIRAI_NAMES, PEJINBO_NAMES, PEMEIZA_NAMES,
PEMINAMIKAWA_NAMES, PEMIRAI_NAMES, PEMUKAIDO_NAMES, PENAKAUMI_NAMES, PENASSE_NAMES,
PERUBEL_NAMES, PESAKI_NAMES, PESOKOTANI_NAMES, PETEMARI_NAMES, PETONMA_NAMES, PEURYU_NAMES,
PEYAMADA_NAMES, PEYAZERI_NAMES, PEYONEDA_NAMES, PEYUITO_NAMES, SDSBAN_NAMES, SDSCHANDLER_NAMES,
SDSCUSACK_NAMES, SDSDERIERI_NAMES, SDSDIANE_NAMES, SDSDROLE_NAMES, SDSELAINE_NAMES,
SDSELIZABETH_NAMES, SDSESCANOR_NAMES, SDSESTAROSSA_NAMES, SDSGALAND_NAMES, SDSGLOXINIA_NAMES,
SDSGOWTHER_NAMES, SDSHAWK_NAMES, SDSKING_NAMES, SDSMELASCULA_NAMES, SDSMELIODAS_NAMES,
SDSMERLIN_NAMES, SDSMONSPEET_NAMES, SDSZELDRIS_NAMES, csmAkiCard, csmAsaCard, csmCurseCard,
csmDarknessCard, csmDeathCard, csmDenjiCard, csmEternityCard, csmFallingCard, csmFamineCard,
csmFireCard, csmFoxCard, csmFumikoCard, csmFushiCard, csmFutureCard, csmGhostCard, csmGunCard,
csmHellCard, csmHimenoCard, csmKishibeCard, csmKobeniCard, csmKuroseCard, csmMadokaCard,
csmMakimaCard, csmPochitaCard, csmPowerCard, csmPunishmentCard, csmRezeCard, csmSantaCard,
csmTanakaCard, csmTendoCard, hgKobatoCard, hgKodakaCard, hgRicaCard, hgSenaCard, hgYozoraCard,
hgYukimuraCard, ogEbinaCard, ogHarunoCard, ogHayamaCard, ogHikigayaCard, ogHiratsukaCard,
ogIsshikiCard, ogKawasakiCard, ogKomachiCard, ogMiuraCard, ogOrimotoCard, ogSagamiCard,
ogShiromeguriCard, ogTaishiCard, ogTobeCard, ogTotsukaCard, ogTsurumiCard, ogYuigahamaCard,
ogYukinoshitaCard, ogZaimokuzaCard, omAiCard, omGrandmaCard, omGrandpaCard, omKagamiCard,
omNanakoCard, omOdaCard, omOrieCard, omRinkoCard, omRinkoDadCard, omRinkoMomCard, omSunaDadCard,
omSunaMomCard, omSunagawaCard, omTakeoCard, omTanakaCard, omYukikaCard, omYurikoCard,
omYutakaCard, p5ChihayaCard, p5HenchmanCard, p5HifumiCard, p5IwaiCard, p5KaneshiroCard,
p5MadarameCard, p5OkumuraCard, p5PalaceKamoshidaCard, p5ShadowAkechiCard, p5ShadowSaeCard,
p5ShidoCard, p5ShinyaCard, p5YoshidaCard, peBaltaCard, peBareCard, peChildMiraiCard, peJinboCard,
peMeizaCard, peMinamikawaCard, peMiraiCard, peMukaidoCard, peNakaumiCard, peNasseCard,
peRubelCard, peSakiCard, peSokotaniCard, peTemariCard, peTonmaCard, peUryuCard, peYamadaCard,
peYazeriCard, peYonedaCard, peYuitoCard, sdsBanCard, sdsChandlerCard, sdsCusackCard,
sdsDerieriCard, sdsDianeCard, sdsDroleCard, sdsElaineCard, sdsElizabethCard, sdsEscanorCard,
sdsEstarossaCard, sdsGalandCard, sdsGloxiniaCard, sdsGowtherCard, sdsHawkCard, sdsKingCard,
sdsMelasculaCard, sdsMeliodasCard, sdsMerlinCard, sdsMonspeetCard, sdsZeldrisCard
} from "./cards/chainsawman";
import {
BBAKARI_NAMES, BBASUMI_NAMES, BBCHINAMI_NAMES, BBFUMINO_NAMES, BBHANAE_NAMES,
BBKAWASE_NAMES, BBKAZUKI_NAMES, BBMAFUYUDAD_NAMES, BBMAFUYUMOM_NAMES, BBMAFUYU_NAMES,
BBMIHARU_NAMES, BBMIZUKI_NAMES, BBNARIYUKI_NAMES, BBRIZUDAD_NAMES, BBRIZUMOM_NAMES, BBRIZU_NAMES,
BBSEKIJO_NAMES, BBURUKADAD_NAMES, BBURUKAMOM_NAMES, BBURUKA_NAMES, HGAOI_NAMES, HGBUTLER_NAMES,
HGHASEGAMOM_NAMES, HGHAYATO_NAMES, HGHINA_NAMES, HGKATE_NAMES, HGMARIA_NAMES, HGRICADAD_NAMES,
HGSENABRO_NAMES, HGSENAMOM_NAMES, HGSTELLA_NAMES, HGTENMA_NAMES, HGYOZOMOM_NAMES,
HGYUKIMOM_NAMES, YRCHISAKI_NAMES, YRKOGARASHI_NAMES, YRNONKO_NAMES, YRSAGIRI_NAMES, YRYAYA_NAMES,
YRYUUNA_NAMES, bbAkariCard, bbAsumiCard, bbChinamiCard, bbFuminoCard, bbHanaeCard, bbKawaseCard,
bbKazukiCard, bbMafuyuCard, bbMafuyuDadCard, bbMafuyuMomCard, bbMiharuCard, bbMizukiCard,
bbNariyukiCard, bbRizuCard, bbRizuDadCard, bbRizuMomCard, bbSekijoCard, bbUrukaCard,
bbUrukaDadCard, bbUrukaMomCard, hgAoiCard, hgButlerCard, hgHasegaMomCard, hgHayatoCard,
hgHinaCard, hgKateCard, hgMariaCard, hgRicaDadCard, hgSenaBroCard, hgSenaMomCard, hgStellaCard,
hgTenmaCard, hgYozoMomCard, hgYukiMomCard, yrChisakiCard, yrKogarashiCard, yrNonkoCard,
yrSagiriCard, yrYayaCard, yrYuunaCard
} from "./cards/haganai-benkyou";
import {
KRAKI_NAMES, KRDORORO_NAMES, KRFUYUKI_NAMES, KRKURURU_NAMES, KRNATSUMI_NAMES,
KRTAMAMA_NAMES, YRCHITOSE_NAMES, YRGEN_NAMES, YRHARUMU_NAMES, YRHIBARI_NAMES, YRHYODO_NAMES,
YRKARURA_NAMES, YRMATORA_NAMES, YROBORO_NAMES, YRRYUZEN_NAMES, YRSHAKUHITO_NAMES,
YRYAYAMOM_NAMES, YRYUNAGI_NAMES, YRYUUNADAD_NAMES, YRYUUNAMOM_NAMES, krAkiCard, krDororoCard,
krFuyukiCard, krKururuCard, krNatsumiCard, krTamamaCard, yrChitoseCard, yrGenCard, yrHarumuCard,
yrHibariCard, yrHyodoCard, yrKaruraCard, yrMatoraCard, yrOboroCard, yrRyuzenCard,
yrShakuhitoCard, yrYayaMomCard, yrYunagiCard, yrYuunaDadCard, yrYuunaMomCard
} from "./cards/yuragisou-keroro";
import "./cards/keroro-shinchan"; // ケロロ軍曹残り + クレヨンしんちゃん batch
import { batch1011Card } from "./cards/shinchan-pokemon-streamers";
import { batch12Card } from "./cards/streamers-dragonquest";
import { batch13Card } from "./cards/dragonquest-apeescape";
import { batch14Card } from "./cards/batch-014";
import { batch15Card } from "./cards/batch-015";
import { batch16Card } from "./cards/batch-016";
import { batch17Card } from "./cards/batch-017";
import { batch18Card } from "./cards/batch-018";
import { batch19Card } from "./cards/batch-019";
import { batch20Card } from "./cards/batch-020";
import { batch21Card } from "./cards/batch-021";
import { batch22Card } from "./cards/batch-022";
import { batch23Card } from "./cards/batch-023";
import { batch24Card } from "./cards/batch-024";
import { batch25Card } from "./cards/batch-025";
import { batch26Card } from "./cards/batch-026";
import { batch27Card } from "./cards/batch-027";
import { batch28Card } from "./cards/batch-028";
import { batch29Card } from "./cards/batch-029";
import { batch30Card } from "./cards/batch-030";
import { batch31Card } from "./cards/batch-031";
import { batch32Card } from "./cards/batch-032";
import { batch33Card } from "./cards/batch-033";
import { batch34Card } from "./cards/batch-034";
import { batch35Card } from "./cards/batch-035";
import { batch36Card } from "./cards/batch-036";
import { batch37Card } from "./cards/batch-037";
import { batch38Card } from "./cards/batch-038";
import { batch39Card } from "./cards/batch-039";
import { batch40Card } from "./cards/batch-040";
import { batch41Card } from "./cards/batch-041";
import { batch42Card } from "./cards/batch-042";
import { batch43Card } from "./cards/batch-043";
import { batch44Card } from "./cards/batch-044";
import { batch45Card } from "./cards/batch-045";
import { batch46Card } from "./cards/batch-046";
import { batch47Card } from "./cards/batch-047";
import { batch48Card } from "./cards/batch-048";
import { batch49Card } from "./cards/batch-049";
import { batch50Card } from "./cards/batch-050";
import { batch51Card } from "./cards/batch-051";
import { batch52Card } from "./cards/batch-052";
import "./cards/batch-053"; // バッチ53: ゴースト・オブ・ツシマ残り1枚（境井正。安達政子は
import { batch53Card } from "./cards/batch-052-2";
import { batch54Card } from "./cards/batch-054";
import { batch55Card } from "./cards/batch-055";
import { batch56Card } from "./cards/batch-056";
import { batch57Card } from "./cards/batch-057";
import { batch58Card } from "./cards/batch-058";
import { batch60Card } from "./cards/batch-059";
import {
batch61Card, batch62Card, batch63Card, batch64Card, batch65Card, batch66Card, batch67Card,
batch68Card
} from "./cards/batch-061";
import { batch69Card } from "./cards/batch-069";
import { batch70Card } from "./cards/batch-070";
import { batch71Card } from "./cards/batch-071";
import { batch72Card } from "./cards/batch-072";
import "./cards/batch-073"; // バッチ73: ミサイド残り5＋くにおくんシリーズ15。
import "./cards/batch-075"; // バッチ75: 魔法騎士レイアース残り6＋アオのハコ14。
import { batch89Card } from "./cards/batch-076";
import {
batch100Card, batch101Card, batch102Card, batch103Card, batch90Card, batch91Card,
batch92Card, batch93Card, batch94Card, batch95Card, batch96Card, batch97Card, batch98Card,
batch99Card
} from "./cards/batch-076-2";
import {
batch104Card, batch105Card, batch106Card, batch107Card, batch108Card, batch109Card,
batch110Card, batch111Card, batch112Card, batch113Card, batch114Card, batch115Card, batch116Card,
batch117Card
} from "./cards/batch-076-3";
import {
batch118Card, batch119Card, batch120Card, batch121Card, batch122Card, batch123Card,
batch124Card, batch125Card, batch126Card, batch127Card, batch128Card, batch129Card, batch130Card,
batch131Card, batch132Card
} from "./cards/batch-076-4";
import { batch134Card } from "./cards/batch-134";
import { batch135Card } from "./cards/batch-135";
import { batch136Card } from "./cards/batch-136";
import { batch137Card } from "./cards/batch-137";
import { batch138Card } from "./cards/batch-138";
import { batch139Card } from "./cards/batch-139";
import { batch140Card } from "./cards/batch-140";
import { batch141Card } from "./cards/batch-141";
import { batch142Card } from "./cards/batch-142";
import { batch143Card } from "./cards/batch-143";
import { batch144Card } from "./cards/batch-144";
import { batch145Card } from "./cards/batch-145";
import { batch146Card } from "./cards/batch-146";
import { batch147Card } from "./cards/batch-147";
import { batch148Card } from "./cards/batch-148";
import { batch149Card } from "./cards/batch-149";
import { batch150Card } from "./cards/batch-150";
import "./cards/batch-151"; // バッチ151: 魔法科高校の劣等生残り20枚。「第一高校の連携」拡張(魔法科同士+7%/体)。アンジェリーナ・烈・さやか・かすみ・いずみ・きょうこ・あやこ・まや・やくも・みなみは作品選択候補。四葉元造は絵未生成pending。
import { batch152Card } from "./cards/batch-152";
import { batch153Card } from "./cards/batch-153";
import { batch154Card } from "./cards/batch-154";
import { batch155Card } from "./cards/batch-155";
import { batch156Card } from "./cards/batch-156";
import { batch157Card } from "./cards/batch-157";
import { batch158Card } from "./cards/batch-158";
import { batch159Card } from "./cards/batch-159";
import { batch160Card } from "./cards/batch-160";
import { batch161Card } from "./cards/batch-161";
import { batch162Card } from "./cards/batch-162";
import { batch163Card } from "./cards/batch-163";
import { batch164Card } from "./cards/batch-164";
import { batch165Card } from "./cards/batch-165";
import { batch166Card } from "./cards/batch-166";
import { batch167Card } from "./cards/batch-167";
import { batch168Card } from "./cards/batch-168";
import { batch169Card } from "./cards/batch-169";
import {
batch133Card, batch151Card, batch170Card, batch59Card, batch73Card, batch74Card,
batch75Card, batch76Card, batch77Card, batch78Card, batch79Card, batch80Card, batch81Card,
batch82Card, batch83Card, batch84Card, batch85Card, batch86Card, batch87Card, batch88Card
} from "./cards/batch-170";
import { FUJITORA_NAMES, VERGO_NAMES, fujitoraCard, vergoCard } from "./cards/meltan";
import {
ARMIN_NAMES, EREN_NAMES, ERWIN_NAMES, HANGE_NAMES, LEVI_NAMES, MIKASA_NAMES, REINER_NAMES,
SASHA_NAMES, arminCard, erenCard, erwinCard, hangeCard, leviCard, mikasaCard, reinerCard,
sashaCard
} from "./cards/attackontitan";
import "./cards/jojo"; // ジョジョの奇妙な冒険
import "./cards/hunterhunter"; // ハンターハンター
import "./cards/hunterhunter-add"; // ハンターハンター追加（+50）
import "./cards/fumetsu"; // 不滅のあなたへ
import "./cards/kingdomhearts"; // キングダムハーツ
import "./cards/puyopuyo"; // ぷよぷよ
import "./cards/taiko"; // 太鼓の達人
import "./cards/darkgathering"; // ダークギャザリング
import "./cards/yokaiwatch-add"; // 妖怪ウォッチ（追加）
import "./cards/dragonquest-add"; // ドラゴンクエスト（追加）
import "./cards/naruto"; // NARUTO
import "./cards/tokyorevengers"; // 東京リベンジャーズ
import {
ABSOL_NAMES, AGGRON_NAMES, ALTARIA_NAMES, ANORITH_NAMES, ARMALDO_NAMES, ARON_NAMES,
AZURILL_NAMES, BAGON_NAMES, BALTOY_NAMES, BANETTE_NAMES, BARBOACH_NAMES, BEAUTIFLY_NAMES,
BELDUM_NAMES, BLAZIKEN_NAMES, BRELOOM_NAMES, CACNEA_NAMES, CACTURNE_NAMES, CAMERUPT_NAMES,
CARVANHA_NAMES, CASCOON_NAMES, CASTFORM_NAMES, CHIMECHO_NAMES, CLAMPERL_NAMES, CLAYDOL_NAMES,
COMBUSKEN_NAMES, CORPHISH_NAMES, CRADILY_NAMES, CRAWDAUNT_NAMES, DELCATTY_NAMES, DEOXYS_NAMES,
DUSCLOPS_NAMES, DUSKNOIR_NAMES, DUSKULL_NAMES, DUSTOX_NAMES, ELECTRIKE_NAMES, EXPLOUD_NAMES,
FEEBAS_NAMES, FLYGON_NAMES, FROSLASS_NAMES, GALLADE_NAMES, GARDEVOIR_NAMES, GLALIE_NAMES,
GLINOONE_NAMES, GOREBYSS_NAMES, GROUDON_NAMES, GROVYLE_NAMES, GRUMPIG_NAMES, GULPIN_NAMES,
GZIGZAGOON_NAMES, HARIYAMA_NAMES, HUNTAIL_NAMES, ILLUMISE_NAMES, JIRACHI_NAMES, KECLEON_NAMES, REGIELEKI_NAMES, REGIDRAGO_NAMES, OGERPON_TEAL_NAMES, OGERPON_WELLSPRING_NAMES, OGERPON_HEARTHFLAME_NAMES, OGERPON_CORNERSTONE_NAMES, // nda-ogerpon-masks-v1
KIRLIA_NAMES, KYOGRE_NAMES, LAIRON_NAMES, LATIAS_NAMES, LATIOS_NAMES, LILEEP_NAMES,
LINOONE_NAMES, LOMBRE_NAMES, LOTAD_NAMES, LOUDRED_NAMES, LUDICOLO_NAMES, LUNATONE_NAMES,
LUVDISC_NAMES, MAKUHITA_NAMES, MANECTRIC_NAMES, MARSHTOMP_NAMES, MASQUERAIN_NAMES, MAWILE_NAMES,
MEDICHAM_NAMES, MEDITITE_NAMES, METANG_NAMES, MIGHTYENA_NAMES, MILOTIC_NAMES, MINUN_NAMES,
MUDKIP_NAMES, NINCADA_NAMES, NINJASK_NAMES, NOSEPASS_NAMES, NUMEL_NAMES, NUZLEAF_NAMES,
OBSTAGOON_NAMES, PELIPPER_NAMES, PLUSLE_NAMES, POOCHYENA_NAMES, PROBOPASS_NAMES, RALTS_NAMES,
RAYQUAZA_NAMES, REGICE_NAMES, REGIROCK_NAMES, REGISTEEL_NAMES, RELICANTH_NAMES, ROSELIA_NAMES,
ROSERADE_NAMES, SABLEYE_NAMES, SALAMENCE_NAMES, SCEPTILE_NAMES, SEALEO_NAMES, SEEDOT_NAMES,
SEVIPER_NAMES, SHARPEDO_NAMES, SHEDINJA_NAMES, SHELGON_NAMES, SHIFTRY_NAMES, SHROOMISH_NAMES,
SHUPPET_NAMES, SILCOON_NAMES, SKITTY_NAMES, SLAKING_NAMES, SLAKOTH_NAMES, SNORUNT_NAMES,
SOLROCK_NAMES, SPHEAL_NAMES, SPINDA_NAMES, SPOINK_NAMES, SURSKIT_NAMES, SWABLU_NAMES,
SWALOT_NAMES, SWAMPERT_NAMES, SWELLOW_NAMES, TAILLOW_NAMES, TORCHIC_NAMES, TORKOAL_NAMES,
TRAPINCH_NAMES, TREECKO_NAMES, TROPIUS_NAMES, VIBRAVA_NAMES, VIGOROTH_NAMES, VOLBEAT_NAMES,
WAILMER_NAMES, WAILORD_NAMES, WALREIN_NAMES, WHISCASH_NAMES, WHISMUR_NAMES, WINGULL_NAMES,
WURMPLE_NAMES, WYNAUT_NAMES, ZANGOOSE_NAMES, ZIGZAGOON_NAMES, beautiflyCard, blazikenCard,
cascoonCard, combuskenCard, dustoxCard, glinooneCard, grovyleCard, gzigzagoonCard, linooneCard,
lombreCard, lotadCard, ludicoloCard, marshtompCard, mightyenaCard, mudkipCard, obstagoonCard,
poochyenaCard, sceptileCard, seedotCard, silcoonCard, swampertCard, torchicCard, treeckoCard,
wurmpleCard, zigzagoonCard
} from "./cards/pokemon-6";
import {
azurillCard, breloomCard, exploudCard, galladeCard, gardevoirCard, hariyamaCard,
kirliaCard, loudredCard, makuhitaCard, masquerainCard, nincadaCard, ninjaskCard, nosepassCard,
nuzleafCard, pelipperCard, probopassCard, raltsCard, shedinjaCard, shiftryCard, shroomishCard,
skittyCard, slakingCard, slakothCard, surskitCard, swellowCard, taillowCard, vigorothCard,
whismurCard, wingullCard
} from "./cards/pokemon-7";
import {
aggronCard, aronCard, cameruptCard, carvanhaCard, delcattyCard, electrikeCard,
grumpigCard, gulpinCard, illumiseCard, laironCard, manectricCard, mawileCard, medichamCard,
medititeCard, minunCard, numelCard, plusleCard, roseliaCard, roseradeCard, sableyeCard,
sharpedoCard, spindaCard, spoinkCard, swalotCard, torkoalCard, trapinchCard, volbeatCard,
wailmerCard, wailordCard
} from "./cards/pokemon-8";
import {
altariaCard, anorithCard, armaldoCard, baltoyCard, banetteCard, barboachCard, cacneaCard,
cacturneCard, castformCard, claydolCard, corphishCard, cradilyCard, crawdauntCard, dusclopsCard,
dusknoirCard, duskullCard, feebasCard, flygonCard, kecleonCard, lileepCard, lunatoneCard,
miloticCard, seviperCard, shuppetCard, solrockCard, swabluCard, vibravaCard, whiscashCard,
zangooseCard
} from "./cards/pokemon-9";
import {
absolCard, bagonCard, beldumCard, chimechoCard, clamperlCard, froslassCard, glalieCard,
gorebyssCard, groudonCard, huntailCard, jirachiCard, kyogreCard, latiasCard, latiosCard, regielekiCard, regidragoCard, ogerponFormCard, // nda-ogerpon-masks-v1
luvdiscCard, metangCard, rayquazaCard, regiceCard, regirockCard, registeelCard, relicanthCard,
salamenceCard, sealeoCard, shelgonCard, snoruntCard, sphealCard, tropiusCard, walreinCard,
wynautCard
} from "./cards/pokemon-10";
import {
ABOMASNOW_NAMES, ACCELGOR_NAMES, AEGISLASH_NAMES, ALOMOMOLA_NAMES, AMAURA_NAMES,
AMOONGUSS_NAMES, ARCEUS_NAMES, ARCHEN_NAMES, ARCHEOPS_NAMES, AROMATISSE_NAMES, AUDINO_NAMES,
AURORUS_NAMES, AVALUGG_NAMES, AXEW_NAMES, AZELF_NAMES, AZFLOETTE_NAMES, BARBARACLE_NAMES,
BASCULEGION_NAMES, BASCULIN_NAMES, BASTIODON_NAMES, BEARTIC_NAMES, BEHEEYEM_NAMES,
BERGMITE_NAMES, BIBAREL_NAMES, BIDOOF_NAMES, BINACLE_NAMES, BISHARP_NAMES, BLITZLE_NAMES,
BOLDORE_NAMES, BONSLY_NAMES, BOUFFALANT_NAMES, BRAIXEN_NAMES, BRAVIARY_NAMES, BRONZONG_NAMES,
BRONZOR_NAMES, BUDEW_NAMES, BUIZEL_NAMES, BUNEARY_NAMES, BUNNELBY_NAMES, BURMY_NAMES,
CALYREX_NAMES, CARBINK_NAMES, CARRACOSTA_NAMES, CHANDELURE_NAMES, CHATOT_NAMES, CHERRIM_NAMES,
CHERUBI_NAMES, CHESNAUGHT_NAMES, CHESPIN_NAMES, CHIMCHAR_NAMES, CHINGLING_NAMES, CINCCINO_NAMES,
CLAUNCHER_NAMES, CLAWITZER_NAMES, COBALION_NAMES, COFAGRIGUS_NAMES, COMBEE_NAMES,
CONKELDURR_NAMES, COTTONEE_NAMES, CRANIDOS_NAMES, CRESSELIA_NAMES, CROAGUNK_NAMES, CRUSTLE_NAMES,
CRYOGONAL_NAMES, CUBCHOO_NAMES, DARKRAI_NAMES, DARMANITAN_NAMES, DARUMAKA_NAMES, DEDENNE_NAMES,
DEERLING_NAMES, DEINO_NAMES, DELPHOX_NAMES, DEWOTT_NAMES, DIALGA_NAMES, DIANCIE_NAMES,
DIGGERSBY_NAMES, DOUBLADE_NAMES, DRAGALGE_NAMES, DRAPION_NAMES, DRIFBLIM_NAMES, DRIFLOON_NAMES,
DRILBUR_NAMES, DRUDDIGON_NAMES, DUCKLETT_NAMES, DUOSION_NAMES, DURANT_NAMES, DWEBBLE_NAMES,
EELEKTRIK_NAMES, EELEKTROSS_NAMES, ELECTIVIRE_NAMES, ELGYEM_NAMES, EMBOAR_NAMES, EMOLGA_NAMES,
EMPOLEON_NAMES, ESCAVALIER_NAMES, ESPURR_NAMES, EXCADRILL_NAMES, FENNEKIN_NAMES, FERROSEED_NAMES,
FERROTHORN_NAMES, FINNEON_NAMES, FLABEBE_NAMES, FLETCHINDER_NAMES, FLETCHLING_NAMES,
FLOATZEL_NAMES, FLOETTE_NAMES, FLORGES_NAMES, FOONGUS_NAMES, FRAXURE_NAMES, FRILLISH_NAMES,
FROAKIE_NAMES, FROGADIER_NAMES, FURFROU_NAMES, GABITE_NAMES, GALVANTULA_NAMES, GARBODOR_NAMES, GARBODOR_GMAX_NAMES,
GARCHOMP_NAMES, GASTRODON_NAMES, GDARMANITAN_NAMES, GDARUMAKA_NAMES, GENESECT_NAMES, GIBLE_NAMES,
GIGALITH_NAMES, GIRATINA_NAMES, GLACEON_NAMES, GLAMEOW_NAMES, GLASTRIER_NAMES, GOGOAT_NAMES,
GOLETT_NAMES, GOLURK_NAMES, GOODRA_NAMES, GOOMY_NAMES, GOTHITA_NAMES, GOTHITELLE_NAMES,
GOTHORITA_NAMES, GOURGEIST_NAMES, GRENINJA_NAMES, GROTLE_NAMES, GSTUNFISK_NAMES, GURDURR_NAMES,
GYAMASK_NAMES, HAPPINY_NAMES, HAVALUGG_NAMES, HAWLUCHA_NAMES, HAXORUS_NAMES, HBRAVIARY_NAMES,
HEATMOR_NAMES, HEATRAN_NAMES, HELIOLISK_NAMES, HELIOPTILE_NAMES, HERDIER_NAMES, HGOODRA_NAMES,
HIPPOPOTAS_NAMES, HIPPOWDON_NAMES, HLILLIGANT_NAMES, HONEDGE_NAMES, HOOPA_NAMES, HSAMUROTT_NAMES,
HYDREIGON_NAMES, HZOROARK_NAMES, HZORUA_NAMES, INFERNAPE_NAMES, INKAY_NAMES, JELLICENT_NAMES,
JOLTIK_NAMES, KARRABLAST_NAMES, KELDEO_NAMES, KINGAMBIT_NAMES, KLANG_NAMES, KLEFKI_NAMES,
KLINKLANG_NAMES, KLINK_NAMES, KRICKETOT_NAMES, KRICKETUNE_NAMES, KROKOROK_NAMES,
KROOKODILE_NAMES, KYUREM_NAMES, LAMPENT_NAMES, LANDORUS_NAMES, LARVESTA_NAMES, LEAFEON_NAMES,
LEAVANNY_NAMES, LICKILICKY_NAMES, LIEPARD_NAMES, LILLIGANT_NAMES, LILLIPUP_NAMES, LITLEO_NAMES,
LITWICK_NAMES, LOPUNNY_NAMES, LUCARIO_NAMES, LUMINEON_NAMES, LUXIO_NAMES, LUXRAY_NAMES,
MAGMORTAR_NAMES, MAGNEZONE_NAMES, MALAMAR_NAMES, MANAPHY_NAMES, MANDIBUZZ_NAMES, MARACTUS_NAMES,
MELOETTA_NAMES, MEOWSTIC_NAMES, MESPRIT_NAMES, MIENFOO_NAMES, MIENSHAO_NAMES, MIMEJR_NAMES,
MINCCINO_NAMES, MONFERNO_NAMES, MOTHIM_NAMES, MUNCHLAX_NAMES, MUNNA_NAMES, MUSHARNA_NAMES,
NOIBAT_NAMES, NOIVERN_NAMES, OSHAWOTT_NAMES, PACHIRISU_NAMES, PALKIA_NAMES, PALPITOAD_NAMES,
PANCHAM_NAMES, PANGORO_NAMES, PANPOUR_NAMES, PANSAGE_NAMES, PANSEAR_NAMES, PATRAT_NAMES,
PAWNIARD_NAMES, PETILIL_NAMES, PHANTUMP_NAMES, PHIONE_NAMES, PIDOVE_NAMES, PIGNITE_NAMES,
PIPLUP_NAMES, PRINPLUP_NAMES, PUMPKABOO_NAMES, PURRLOIN_NAMES, PURUGLY_NAMES, PYROAR_NAMES,
QUILLADIN_NAMES, RAMPARDOS_NAMES, REGIGIGAS_NAMES, RESHIRAM_NAMES, REUNICLUS_NAMES,
RHYPERIOR_NAMES, RIOLU_NAMES, ROGGENROLA_NAMES, ROTOM_NAMES, RUFFLET_NAMES, RUNERIGUS_NAMES,
SAMUROTT_NAMES, SANDILE_NAMES, SAWK_NAMES, SAWSBUCK_NAMES, SCATTERBUG_NAMES, SCOLIPEDE_NAMES,
SCRAFTY_NAMES, SCRAGGY_NAMES, SEISMITOAD_NAMES, SERPERIOR_NAMES, SERVINE_NAMES, SEWADDLE_NAMES,
SHAYMIN_NAMES, SHELLOS_NAMES, SHELMET_NAMES, SHIELDON_NAMES, SHINX_NAMES, SIGILYPH_NAMES,
SIMIPOUR_NAMES, SIMISAGE_NAMES, SIMISEAR_NAMES, SKIDDO_NAMES, SKORUPI_NAMES, SKRELP_NAMES,
SKUNTANK_NAMES, SLIGGOO_NAMES, SLURPUFF_NAMES, SNIVY_NAMES, SNOVER_NAMES, SOLOSIS_NAMES,
SPECTRIER_NAMES, SPEWPA_NAMES, SPIRITOMB_NAMES, SPRITZEE_NAMES, STARAPTOR_NAMES, STARAVIA_NAMES,
STARLY_NAMES, STOUTLAND_NAMES, STUNFISK_NAMES, STUNKY_NAMES, SWADLOON_NAMES, SWANNA_NAMES,
SWIRLIX_NAMES, SWOOBAT_NAMES, SYLVEON_NAMES, TALONFLAME_NAMES, TANGROWTH_NAMES, TEPIG_NAMES,
THROH_NAMES, THUNDURUS_NAMES, TIMBURR_NAMES, TIRTOUGA_NAMES, TORTERRA_NAMES, TOXICROAK_NAMES,
TRANQUILL_NAMES, TREVENANT_NAMES, TRUBBISH_NAMES, TURTWIG_NAMES, TYMPOLE_NAMES, TYNAMO_NAMES,
TYRANTRUM_NAMES, TYRUNT_NAMES, UNFEZANT_NAMES, UXIE_NAMES, VANILLISH_NAMES, VANILLITE_NAMES,
VANILLUXE_NAMES, VENIPEDE_NAMES, VESPIQUEN_NAMES, VICTINI_NAMES, VIRIZION_NAMES, VIVILLON_NAMES,
VOLCANION_NAMES, VOLCARONA_NAMES, VULLABY_NAMES, WATCHOG_NAMES, WHIMSICOTT_NAMES,
WHIRLIPEDE_NAMES, WOOBAT_NAMES, WORMADAM_NAMES, XERNEAS_NAMES, YAMASK_NAMES, YVELTAL_NAMES,
ZEBSTRIKA_NAMES, ZEKROM_NAMES, ZOROARK_NAMES, ZORUA_NAMES, ZWEILOUS_NAMES, ZYGARDE_NAMES,
bibarelCard, bidoofCard, budewCard, chimcharCard, deoxysCard, empoleonCard, grotleCard,
infernapeCard, kricketotCard, kricketuneCard, luxioCard, luxrayCard, monfernoCard, piplupCard,
prinplupCard, shinxCard, staraptorCard, staraviaCard, starlyCard, torterraCard, turtwigCard
} from "./cards/pokemon-11";
import {
MIZOGUCHI_NAMES, YAJU_NAMES, bastiodonCard, bronzongCard, bronzorCard, buizelCard,
bunearyCard, burmyCard, cherrimCard, cherubiCard, chinglingCard, combeeCard, cranidosCard,
drifblimCard, drifloonCard, floatzelCard, gastrodonCard, glameowCard, lopunnyCard, mizoguchiCard,
mothimCard, pachirisuCard, puruglyCard, rampardosCard, shellosCard, shieldonCard, skuntankCard,
stunkyCard, vespiquenCard, wormadamCard, yajuCard
} from "./cards/pokemon-12";
import {
abomasnowCard, bonslyCard, chatotCard, croagunkCard, drapionCard, electivireCard,
finneonCard, gabiteCard, garchompCard, gibleCard, glaceonCard, happinyCard, hippopotasCard,
hippowdonCard, leafeonCard, lickilickyCard, lucarioCard, lumineonCard, magmortarCard,
magnezoneCard, mimejrCard, munchlaxCard, rhyperiorCard, rioluCard, skorupiCard, snoverCard,
spiritombCard, tangrowthCard, toxicroakCard
} from "./cards/pokemon-13";
import {
arceusCard, azelfCard, cresseliaCard, darkraiCard, dewottCard, dialgaCard, emboarCard,
giratinaCard, heatranCard, hsamurottCard, lillipupCard, manaphyCard, mespritCard, oshawottCard,
palkiaCard, patratCard, phioneCard, pigniteCard, regigigasCard, rotomCard, samurottCard,
serperiorCard, servineCard, shayminCard, snivyCard, tepigCard, uxieCard, victiniCard, watchogCard
} from "./cards/pokemon-14";
import {
audinoCard, blitzleCard, boldoreCard, conkeldurrCard, drilburCard, excadrillCard,
gigalithCard, gurdurrCard, herdierCard, liepardCard, munnaCard, musharnaCard, panpourCard,
pansageCard, pansearCard, pidoveCard, purrloinCard, roggenrolaCard, simipourCard, simisageCard,
simisearCard, stoutlandCard, swoobatCard, timburrCard, tranquillCard, tympoleCard, unfezantCard,
woobatCard, zebstrikaCard
} from "./cards/pokemon-15";
import {
basculegionCard, basculinCard, cottoneeCard, crustleCard, darmanitanCard, darumakaCard,
dwebbleCard, gdarmanitanCard, gdarumakaCard, hlilligantCard, krokorokCard, krookodileCard,
leavannyCard, lilligantCard, maractusCard, palpitoadCard, petililCard, sandileCard, sawkCard,
scolipedeCard, scraftyCard, scraggyCard, seismitoadCard, sewaddleCard, swadloonCard, throhCard,
venipedeCard, whimsicottCard, whirlipedeCard
} from "./cards/pokemon-16";
import {
archenCard, archeopsCard, carracostaCard, cinccinoCard, cofagrigusCard, deerlingCard,
ducklettCard, duosionCard, garbodorCard, garbodorGigantamaxCard, gothitaCard, gothitelleCard, gothoritaCard, gyamaskCard,
hzoroarkCard, hzoruaCard, minccinoCard, reuniclusCard, runerigusCard, sigilyphCard, solosisCard,
swannaCard, tirtougaCard, trubbishCard, vanillishCard, vanilliteCard, vanilluxeCard, yamaskCard,
zoroarkCard, zoruaCard
} from "./cards/pokemon-17";
import {
alomomolaCard, amoongussCard, axewCard, bearticCard, beheeyemCard, chandelureCard,
cubchooCard, eelektrikCard, eelektrossCard, elgyemCard, emolgaCard, escavalierCard,
ferroseedCard, ferrothornCard, foongusCard, fraxureCard, frillishCard, galvantulaCard,
haxorusCard, jellicentCard, joltikCard, karrablastCard, klangCard, klinkCard, klinklangCard,
lampentCard, litwickCard, sawsbuckCard, tynamoCard
} from "./cards/pokemon-18";
import {
accelgorCard, bisharpCard, bouffalantCard, braviaryCard, cobalionCard, cryogonalCard,
deinoCard, druddigonCard, durantCard, golettCard, golurkCard, gstunfiskCard, hbraviaryCard,
heatmorCard, hydreigonCard, kingambitCard, larvestaCard, mandibuzzCard, mienfooCard,
mienshaoCard, pawniardCard, ruffletCard, shelmetCard, stunfiskCard, thundurusCard, virizionCard,
volcaronaCard, vullabyCard, zweilousCard
} from "./cards/pokemon-19";
import {
braixenCard, bunnelbyCard, calyrexCard, chesnaughtCard, chespinCard, delphoxCard,
diggersbyCard, fennekinCard, fletchinderCard, fletchlingCard, froakieCard, frogadierCard,
blackKyuremCard, BLACK_KYUREM_NAMES, metaGroudonCard, META_GROUDON_NAMES, primalGroudonCard, PRIMAL_GROUDON_NAMES, primalKyogreCard, PRIMAL_KYOGRE_NAMES, darkDialgaCard, DARK_DIALGA_NAMES, megaRayquazaCard, MEGA_RAYQUAZA_NAMES, genesectCard, glastrierCard, greninjaCard, keldeoCard, kyuremCard, landorusCard, litleoCard,
meloettaCard, quilladinCard, reshiramCard, scatterbugCard, spectrierCard, spewpaCard,
talonflameCard, vivillonCard, zekromCard
} from "./cards/pokemon-20";
import {
aegislashCard, aromatisseCard, azfloetteCard, barbaracleCard, binacleCard, clauncherCard,
clawitzerCard, doubladeCard, dragalgeCard, espurrCard, flabebeCard, floetteCard, florgesCard,
furfrouCard, gogoatCard, helioliskCard, helioptileCard, honedgeCard, inkayCard, malamarCard,
meowsticCard, panchamCard, pangoroCard, pyroarCard, skiddoCard, skrelpCard, slurpuffCard,
spritzeeCard, swirlixCard
} from "./cards/pokemon-21";
import {
ANINETALES_NAMES, ARBOK_NAMES, ASANDSHREW_NAMES, ASANDSLASH_NAMES, AVULPIX_NAMES,
BEEDRILL_NAMES, BUTTERFREE_GMAX_NAMES, BUTTERFREE_NAMES, CATERPIE_NAMES, CLEFABLE_NAMES, CLEFAIRY_NAMES, DIGLETT_NAMES,
DUGTRIO_NAMES, EKANS_NAMES, FEAROW_NAMES, GLOOM_NAMES, GOLBAT_NAMES, JIGGLYPUFF_NAMES,
KAKUNA_NAMES, KOFFING_NAMES, METAPOD_NAMES, NIDOKING_NAMES, NIDOQUEEN_NAMES, NIDORANF_NAMES,
NIDORANM_NAMES, NIDORINA_NAMES, NIDORINO_NAMES, NINETALES_NAMES, ODDISH_NAMES, PARASECT_NAMES,
PARAS_NAMES, PIDGEOTTO_NAMES, PIDGEOT_NAMES, PIDGEY_NAMES, RAICHU_NAMES, RATICATE_NAMES,
RATTATA_NAMES, SANDSHREW_NAMES, SANDSLASH_NAMES, SPEAROW_NAMES, VENOMOTH_NAMES, VENONAT_NAMES,
VILEPLUME_NAMES, VULPIX_NAMES, WEEDLE_NAMES, WEEZING_NAMES, WIGGLYTUFF_NAMES, ZUBAT_NAMES,
amauraCard, aurorusCard, avaluggCard, bergmiteCard, carbinkCard, dedenneCard, diancieCard,
goodraCard, goomyCard, gourgeistCard, havaluggCard, hawluchaCard, hgoodraCard, hoopaCard,
klefkiCard, noibatCard, noivernCard, phantumpCard, pumpkabooCard, sliggooCard, sylveonCard,
trevenantCard, tyrantrumCard, tyruntCard, volcanionCard, xerneasCard, yveltalCard, zygardeCard
} from "./cards/pokemon-22";
import {
ABRA_NAMES, ADIGLETT_NAMES, ADUGTRIO_NAMES, AERODACTYL_NAMES, AEXEGGUTOR_NAMES,
AGEODUDE_NAMES, AGOLEM_NAMES, AGRAVELER_NAMES, AGRIMER_NAMES, ALAKAZAM_NAMES, AMAROWAK_NAMES,
AMEOWTH_NAMES, AMUK_NAMES, APERSIAN_NAMES, ARCANINE_NAMES, ARMOREDMEWTWO_NAMES, ARTICUNO_NAMES,
BELLSPROUT_NAMES, CHANSEY_NAMES, CLOYSTER_NAMES, CUBONE_NAMES, DEWGONG_NAMES, DITTO_NAMES,
DODRIO_NAMES, DODUO_NAMES, DRAGONAIR_NAMES, DRAGONITE_NAMES, DRATINI_NAMES, DROWZEE_NAMES,
EEVEE_NAMES, EEVEE_GMAX_NAMES, ELECTABUZZ_NAMES, ELECTRODE_NAMES, EXEGGCUTE_NAMES, EXEGGUTOR_NAMES,
FARFETCHD_NAMES, FLAREON_NAMES, GARTICUNO_NAMES, GASTLY_NAMES, GENGAR_NAMES, GENGAR_GMAX_NAMES, GEODUDE_NAMES,
GFARFETCHD_NAMES, GMOLTRES_NAMES, GMRMIME_NAMES, GOLDEEN_NAMES, GOLDUCK_NAMES, GOLEM_NAMES,
GPONYTA_NAMES, GRAPIDASH_NAMES, GRAVELER_NAMES, GRIMER_NAMES, GROWLITHE_NAMES, GSLOWBRO_NAMES,
GSLOWPOKE_NAMES, GWEEZING_NAMES, GYARADOS_NAMES, GZAPDOS_NAMES, HARCANINE_NAMES, HAUNTER_NAMES,
HELECTRODE_NAMES, HGROWLITHE_NAMES, HITMONCHAN_NAMES, HITMONLEE_NAMES, HORSEA_NAMES,
HVOLTORB_NAMES, HYPNO_NAMES, JOLTEON_NAMES, JYNX_NAMES, KABUTOPS_NAMES, KABUTO_NAMES,
KADABRA_NAMES, KANGASKHAN_NAMES, KINGLER_GMAX_NAMES, KINGLER_NAMES, KRABBY_NAMES, LAPRAS_NAMES, LAPRAS_GMAX_NAMES, LICKITUNG_NAMES,
MACHAMP_GMAX_NAMES, MACHAMP_NAMES, MACHOKE_NAMES, MACHOP_NAMES, MAGIKARP_NAMES, MAGMAR_NAMES, MAGNEMITE_NAMES,
MAGNETON_NAMES, MANKEY_NAMES, MAROWAK_NAMES, MEOWTH_NAMES, MEOWTH_GMAX_NAMES, MEWTWO_NAMES, MEW_NAMES,
MOLTRES_NAMES, MRMIME_NAMES, MUK_NAMES, OMANYTE_NAMES, OMASTAR_NAMES, ONIX_NAMES, PERSIAN_NAMES,
PINSIR_NAMES, POLIWAG_NAMES, POLIWHIRL_NAMES, POLIWRATH_NAMES, PONYTA_NAMES, PORYGON_NAMES,
PRIMEAPE_NAMES, PSYDUCK_NAMES, PTAUROSAQUA_NAMES, PTAUROSBLAZE_NAMES, PTAUROSCOMBAT_NAMES,
RAPIDASH_NAMES, RHYDON_NAMES, RHYHORN_NAMES, SCYTHER_NAMES, SEADRA_NAMES, SEAKING_NAMES,
SEEL_NAMES, SHELLDER_NAMES, SLOWBRO_NAMES, SLOWPOKE_NAMES, SNORLAX_NAMES, SNORLAX_GMAX_NAMES, STARMIE_NAMES,
STARYU_NAMES, STEELIX_NAMES, TANGELA_NAMES, TAUROS_NAMES, TENTACOOL_NAMES, TENTACRUEL_NAMES,
VAPOREON_NAMES, VICTREEBEL_NAMES, VOLTORB_NAMES, WEEPINBELL_NAMES, ZAPDOS_NAMES, arbokCard,
beedrillCard, butterfreeCard, butterfreeGigantamaxCard, caterpieCard, ekansCard, fearowCard, kakunaCard, koffingCard,
metapodCard, nidoqueenCard, nidoranfCard, nidoranmCard, nidorinaCard, nidorinoCard, pidgeotCard,
pidgeottoCard, pidgeyCard, raichuCard, raticateCard, rattataCard, sandshrewCard, sandslashCard,
spearowCard, weedleCard, weezingCard
} from "./cards/pokemon-23";
import {
adiglettCard, adugtrioCard, ameowthCard, aninetalesCard, apersianCard, asandshrewCard,
asandslashCard, avulpixCard, clefableCard, clefairyCard, diglettCard, dugtrioCard, gloomCard,
golbatCard, jigglypuffCard, meowthCard, meowthGigantamaxCard, nidokingCard, ninetalesCard, oddishCard, parasCard,
parasectCard, persianCard, venomothCard, venonatCard, vileplumeCard, vulpixCard, wigglytuffCard,
zubatCard
} from "./cards/pokemon-24";
import {
abraCard, ageodudeCard, agolemCard, agravelerCard, alakazamCard, arcanineCard,
bellsproutCard, geodudeCard, golduckCard, golemCard, gravelerCard, growlitheCard, harcanineCard,
hgrowlitheCard, kadabraCard, machampCard, machampGigantamaxCard, machokeCard, machopCard, mankeyCard, poliwagCard,
poliwhirlCard, poliwrathCard, ponytaCard, primeapeCard, psyduckCard, tentacoolCard,
tentacruelCard, victreebelCard, weepinbellCard
} from "./cards/pokemon-25";
import {
agrimerCard, amukCard, cloysterCard, dewgongCard, dodrioCard, doduoCard, drowzeeCard,
farfetchdCard, gastlyCard, gengarCard, gengarGigantamaxCard, gfarfetchdCard, gponytaCard, grapidashCard, grimerCard,
gslowbroCard, gslowpokeCard, haunterCard, hypnoCard, krabbyCard, magnemiteCard, magnetonCard,
mukCard, onixCard, rapidashCard, seelCard, shellderCard, slowbroCard, slowpokeCard, steelixCard
} from "./cards/pokemon-26";
import {
aexeggutorCard, amarowakCard, chanseyCard, cuboneCard, electrodeCard, exeggcuteCard,
exeggutorCard, gmrmimeCard, goldeenCard, gweezingCard, helectrodeCard, hitmonchanCard,
hitmonleeCard, horseaCard, hvoltorbCard, kangaskhanCard, kinglerCard, kinglerGigantamaxCard, lickitungCard, marowakCard,
mrmimeCard, rhydonCard, rhyhornCard, seadraCard, seakingCard, starmieCard, staryuCard,
tangelaCard, voltorbCard
} from "./cards/pokemon-27";
import {
aerodactylCard, articunoCard, dittoCard, eeveeCard, eeveeGigantamaxCard, electabuzzCard, flareonCard,
garticunoCard, gyaradosCard, gzapdosCard, jolteonCard, jynxCard, kabutoCard, kabutopsCard,
laprasCard, laprasGigantamaxCard, magikarpCard, magmarCard, moltresCard, omanyteCard, omastarCard, pinsirCard,
porygonCard, ptaurosaquaCard, ptaurosblazeCard, ptauroscombatCard, scytherCard, snorlaxCard, snorlaxGigantamaxCard,
taurosCard, vaporeonCard, zapdosCard
} from "./cards/pokemon-28";
import {
HUNTER_NAMES, NANA_NAMES, YUSHA11_NAMES, armoredmewtwoCard, ayanokojiCard, doraemonCard,
dragonairCard, dragoniteCard, dratiniCard, gmoltresCard, gokuCard, hanakappaCard, hanakoCard,
hunterCard, kirbyCard, linkCard, lusamineCard, metagrossCard, mewCard, mewtwoCard, mimikyuCard,
nanaCard, noctisCard, saitamaCard, slimeCard, tornadusCard, yusha11Card, yushaCard
} from "./cards/pokemon-29";
import {
BUCHINYAN_NAMES, DUO_NAMES, ENDERDRAGON_NAMES, FUTON_NAMES, GON_NAMES, HANJOU_NAMES,
JIBANYAN_NAMES, JOTARO_NAMES, KAKYOIN_NAMES, KEITA_NAMES, MOKOU_NAMES, TAKADA_NAMES,
TERRAKION_NAMES, WHISPER_NAMES, buchinyanCard, duoCard, enderDragonCard, futonCard, gonCard,
hanjouCard, jibanyanCard, jotaroCard, kakyoinCard, keitaCard, mokouCard, takadaCard,
terrakionCard, whisperCard
} from "./cards/pokemon-30";
import { ROWLET_NAMES } from "./cards/alias-register";
import {
ALCREMIE_NAMES, APPLETUN_NAMES, APPLIN_NAMES, ARAQUANID_NAMES, ARCHALUDON_NAMES,
ARROKUDA_NAMES, BARRASKEWDA_NAMES, BEWEAR_NAMES, BLIPBUG_NAMES, BOLTUND_NAMES, BOUNSWEET_NAMES,
BRIONNE_NAMES, BRUXISH_NAMES, BUZZWOLE_NAMES, CARKOL_NAMES, CELESTEELA_NAMES, CENTISKORCH_NAMES,
CHARJABUG_NAMES, CHEWTLE_NAMES, CINDERACE_NAMES, CINDERACE_GMAX_NAMES, CLOBBOPUS_NAMES, COALOSSAL_NAMES, COMFEY_NAMES,
COPPERAJAH_NAMES, CORVIKNIGHT_NAMES, CORVISQUIRE_NAMES, COSMOEM_NAMES, COSMOG_NAMES,
CRABOMINABLE_NAMES, CRABRAWLER_NAMES, CRAMORANT_NAMES, CUFANT_NAMES, CURSOLA_NAMES,
CUTIEFLY_NAMES, DARTRIX_NAMES, DECIDUEYE_NAMES, DEWPIDER_NAMES, DHELMISE_NAMES, DOTTLER_NAMES,
DRAGAPULT_NAMES, DRAKLOAK_NAMES, DRAMPA_NAMES, DREDNAW_NAMES, DREEPY_NAMES, DRIZZILE_NAMES,
DUBWOOL_NAMES, DURALUDON_NAMES, EISCUE_NAMES, ELDEGOSS_NAMES, ETERNATUS_NAMES, FALINKS_NAMES,
FLAPPLE_NAMES, FOMANTIS_NAMES, FROSMOTH_NAMES, GMEOWTH_NAMES, GNINETALES_NAMES, GOLISOPOD_NAMES,
GOSSIFLEUR_NAMES, GRAPPLOCT_NAMES, GREEDENT_NAMES, GRIMMSNARL_NAMES, GROOKEY_NAMES,
GRUBBIN_NAMES, GSANDSLASH_NAMES, GUMSHOOS_NAMES, GUZZLORD_NAMES, HAKAMOO_NAMES, HATENNA_NAMES,
HATTERENE_NAMES, HATTREM_NAMES, HDECIDUEYE_NAMES, IMPIDIMP_NAMES, INCINEROAR_NAMES,
INDEEDEE_NAMES, CORVIKNIGHT_GMAX_NAMES, INTELEON_NAMES, INTELEON_GMAX_NAMES, JANGMOO_NAMES, KARTANA_NAMES, KOMALA_NAMES, KOMMOO_NAMES,
KUBFU_NAMES, LITTEN_NAMES, LUNALA_NAMES, LURANTIS_NAMES, LYCANROCDUSK_NAMES,
LYCANROCMIDDAY_NAMES, LYCANROCMIDNIGHT_NAMES, MAGEARNA_NAMES, MAREANIE_NAMES, MARSHADOW_NAMES,
MILCERY_NAMES, MINIOR_NAMES, MORELULL_NAMES, MORGREM_NAMES, MORPEKO_NAMES, MRRIME_NAMES,
MUDBRAY_NAMES, MUDSDALE_NAMES, NECROZMA_NAMES, NICKIT_NAMES, NIHILEGO_NAMES, ORANGURU_NAMES,
ORBEETLE_NAMES, ORBEETLE_GMAX_NAMES, DREDNAW_GMAX_NAMES, COALOSSAL_GMAX_NAMES, FLAPPLE_GMAX_NAMES, APPLETUN_GMAX_NAMES, SANDACONDA_GMAX_NAMES, TOXTRICITY_GMAX_NAMES, CENTISKORCH_GMAX_NAMES, HATTERENE_GMAX_NAMES, GRIMMSNARL_GMAX_NAMES, ALCREMIE_GMAX_NAMES, COPPERAJAH_GMAX_NAMES, ORICORIO_NAMES, PALOSSAND_NAMES, PASSIMIAN_NAMES, PERRSERKER_NAMES,
PHEROMOSA_NAMES, PIKIPEK_NAMES, PINCURCHIN_NAMES, POLTEAGEIST_NAMES, POPPLIO_NAMES,
PRIMARINA_NAMES, PYUKUMUKU_NAMES, RABOOT_NAMES, RIBOMBEE_NAMES, RILLABOOM_NAMES, RILLABOOM_GMAX_NAMES, ROCKRUFF_NAMES,
ROLYCOLY_NAMES, ROOKIDEE_NAMES, SALANDIT_NAMES, SALAZZLE_NAMES, SANDACONDA_NAMES,
SANDYGAST_NAMES, SCORBUNNY_NAMES, SHIINOTIC_NAMES, SILICOBRA_NAMES, SILVALLY_NAMES,
SINISTEA_NAMES, SIRFETCHD_NAMES, SIZZLIPEDE_NAMES, SKWOVET_NAMES, SNOM_NAMES, SOBBLE_NAMES,
SOLGALEO_NAMES, STEENEE_NAMES, STONJOURNER_NAMES, STUFFUL_NAMES, TAPUBULU_NAMES, TAPUFINI_NAMES,
TAPUKOKO_NAMES, TAPULELE_NAMES, THIEVUL_NAMES, THWACKEY_NAMES, TOGEDEMARU_NAMES, TORRACAT_NAMES,
TOUCANNON_NAMES, TOXAPEX_NAMES, TOXEL_NAMES, TOXTRICITY_NAMES, TRUMBEAK_NAMES, TSAREENA_NAMES,
TURTONATOR_NAMES, TYPENULL_NAMES, URSHIFU_NAMES, URSHIFU_SINGLE_NAMES, URSHIFU_RAPID_NAMES, URSHIFU_RAPID_GMAX_NAMES, URSHIFU_SINGLE_GMAX_NAMES, VIKAVOLT_NAMES, WIMPOD_NAMES, WISHIWASHI_NAMES,
WOOLOO_NAMES, XURKITREE_NAMES, YAMPER_NAMES, YUNGOOS_NAMES, ZACIAN_NAMES, ZAMAZENTA_NAMES,
ZARUDE_NAMES, ZERAORA_NAMES, brionneCard, charjabugCard, crabominableCard, crabrawlerCard,
cutieflyCard, dartrixCard, decidueyeCard, grubbinCard, gumshoosCard, hdecidueyeCard,
incineroarCard, littenCard, lycanrocmiddayCard, lycanrocmidnightCard, oricorioCard, pikipekCard,
popplioCard, primarinaCard, ribombeeCard, rockruffCard, rowletCard, torracatCard, toucannonCard,
trumbeakCard, vikavoltCard, yungoosCard
} from "./cards/pokemon-31";
import {
araquanidCard, bewearCard, bounsweetCard, comfeyCard, dewpiderCard, fomantisCard,
golisopodCard, lurantisCard, lycanrocduskCard, mareanieCard, miniorCard, morelullCard,
mudbrayCard, mudsdaleCard, oranguruCard, palossandCard, passimianCard, pyukumukuCard,
salanditCard, salazzleCard, sandygastCard, shiinoticCard, silvallyCard, steeneeCard, stuffulCard,
toxapexCard, tsareenaCard, typenullCard, wimpodCard, wishiwashiCard
} from "./cards/pokemon-32";
import {
bruxishCard, buzzwoleCard, celesteelaCard, cosmoemCard, cosmogCard, dhelmiseCard,
drampaCard, grookeyCard, guzzlordCard, hakamooCard, jangmooCard, kartanaCard, komalaCard,
kommooCard, lunalaCard, magearnaCard, marshadowCard, necrozmaCard, nihilegoCard, pheromosaCard,
solgaleoCard, tapubuluCard, tapufiniCard, tapukokoCard, tapuleleCard, thwackeyCard,
togedemaruCard, turtonatorCard, xurkitreeCard, zeraoraCard
} from "./cards/pokemon-33";
import {
applinCard, blipbugCard, boltundCard, carkolCard, chewtleCard, cinderaceCard, cinderaceGigantamaxCard,
coalossalCard, coalossalGigantamaxCard, corviknightCard, corvisquireCard, dottlerCard, drednawCard, drizzileCard,
dubwoolCard, drednawGigantamaxCard, eldegossCard, flappleCard, flappleGigantamaxCard, gossifleurCard, greedentCard, corviknightGigantamaxCard, inteleonCard, inteleonGigantamaxCard, nickitCard,
orbeetleCard, orbeetleGigantamaxCard, rabootCard, rillaboomCard, rillaboomGigantamaxCard, rolycolyCard, rookideeCard, scorbunnyCard, skwovetCard,
sobbleCard, thievulCard, woolooCard, yamperCard
} from "./cards/pokemon-34";
import {
alcremieCard, alcremieGigantamaxCard, appletunCard, appletunGigantamaxCard, arrokudaCard, barraskewdaCard, centiskorchCard, centiskorchGigantamaxCard, clobbopusCard,
cramorantCard, cursolaCard, falinksCard, frosmothCard, grapploctCard, grimmsnarlCard, grimmsnarlGigantamaxCard,
hatennaCard, hattereneCard, hattereneGigantamaxCard, hattremCard, impidimpCard, milceryCard, morgremCard, mrrimeCard,
perrserkerCard, pincurchinCard, polteageistCard, sandacondaCard, sandacondaGigantamaxCard, silicobraCard, sinisteaCard,
sirfetchdCard, sizzlipedeCard, snomCard, toxelCard, toxtricityCard, toxtricityGigantamaxCard
} from "./cards/pokemon-35";
import {
ULTRANECROZMA_NAMES, archaludonCard, copperajahCard, copperajahGigantamaxCard, cufantCard, dragapultCard,
drakloakCard, dreepyCard, duraludonCard, eiscueCard, eternatusCard, gmeowthCard, gninetalesCard,
gsandslashCard, indeedeeCard, kubfuCard, morpekoCard, stonjournerCard, ultranecrozmaCard,
urshifuCard, urshifuRapidCard, urshifuSingleCard, urshifuRapidGigantamaxCard, urshifuSingleGigantamaxCard, zacianCard, zamazentaCard, zarudeCard
} from "./cards/pokemon-36";
import { canonicalNameFor } from "./cards/canonical";
import {
CROCALOR_NAMES, FIDOUGH_NAMES, FLORAGATO_NAMES, FUECOCO_NAMES, GANRYU_NAMES, JIRO_NAMES,
LECHONK_NAMES, LOKIX_NAMES, MAUSHOLD_NAMES, MEOWSCARADA_NAMES, MUSASHI_NAMES, NEJIRE_NAMES,
NYMBLE_NAMES, OINKOLOGNE_NAMES, OKUNI_NAMES, PAWMI_NAMES, PAWMOT_NAMES, PAWMO_NAMES,
QUAQUAVAL_NAMES, QUAXLY_NAMES, QUAXWELL_NAMES, SKELEDIRGE_NAMES, SPIDOPS_NAMES, SPRIGATITO_NAMES,
TAKAMURA_NAMES, TANDEMAUS_NAMES, TAROUNTULA_NAMES, YOSHITSUNE_NAMES, crocalorCard, fidoughCard,
floragatoCard, fuecocoCard, ganryuCard, jiroCard, lechonkCard, lokixCard, mausholdCard,
meowscaradaCard, musashiCard, nejireCard, nymbleCard, oinkologneCard, okuniCard, pawmiCard,
pawmoCard, pawmotCard, quaquavalCard, quaxlyCard, quaxwellCard, skeledirgeCard, spidopsCard,
sprigatitoCard, takamuraCard, tandemausCard, tarountulaCard, yoshitsuneCard
} from "./cards/fixed-cards";
import {
ARBOLIVA_NAMES, ARMAROUGE_NAMES, BELLIBOLT_NAMES, BRAMBLEGHAST_NAMES, BRAMBLIN_NAMES,
CAPSAKID_NAMES, CERULEDGE_NAMES, CHARCADET_NAMES, DACHSBUN_NAMES, DOLLIV_NAMES, ESPATHRA_NAMES,
FLITTLE_NAMES, GARGANACL_NAMES, GRAFAIAI_NAMES, KILOWATTREL_NAMES, KLAWF_NAMES, MABOSSTIFF_NAMES,
MASCHIFF_NAMES, NACLI_NAMES, NACLSTACK_NAMES, RABSCA_NAMES, RELLOR_NAMES, SCOVILLAIN_NAMES,
SHROODLE_NAMES, SMOLIV_NAMES, SQUAWKABILLY_NAMES, TADBULB_NAMES, TOEDSCOOL_NAMES,
TOEDSCRUEL_NAMES, WATTREL_NAMES, arbolivaCard, armarougeCard, belliboltCard, brambleghastCard,
bramblinCard, capsakidCard, ceruledgeCard, charcadetCard, dachsbunCard, dollivCard, flittleCard,
garganaclCard, grafaiaiCard, kilowattrelCard, klawfCard, mabosstiffCard, maschiffCard, nacliCard,
naclstackCard, rabscaCard, rellorCard, scovillainCard, shroodleCard, smolivCard,
squawkabillyCard, tadbulbCard, toedscoolCard, toedscruelCard, wattrelCard
} from "./cards/fixed-cards-2";
import {
ANNIHILAPE_NAMES, BOMBIRDIER_NAMES, BRUTEBONNET_NAMES, CETITAN_NAMES, CETODDLE_NAMES,
CLODSIRE_NAMES, CYCLIZAR_NAMES, DONDOZO_NAMES, FINIZEN_NAMES, FLAMIGO_NAMES, FLUTTERMANE_NAMES,
GLIMMET_NAMES, GLIMMORA_NAMES, GREATTUSK_NAMES, GREAVARD_NAMES, HOUNDSTONE_NAMES, ORTHWORM_NAMES,
PALAFIN_NAMES, REVAVROOM_NAMES, SCREAMTAIL_NAMES, SLITHERWING_NAMES, TATSUGIRI_NAMES,
TINKATINK_NAMES, TINKATON_NAMES, TINKATUFF_NAMES, VAROOM_NAMES, VELUZA_NAMES, WIGLETT_NAMES,
WUGTRIO_NAMES, annihilapeCard, bombirdierCard, brutebonnetCard, cetitanCard, cetoddleCard,
clodsireCard, cyclizarCard, dondozoCard, espathraCard, finizenCard, flamigoCard, fluttermaneCard,
glimmetCard, glimmoraCard, greattuskCard, greavardCard, houndstoneCard, orthwormCard,
palafinCard, revavroomCard, screamtailCard, tatsugiriCard, tinkatinkCard, tinkatonCard,
tinkatuffCard, varoomCard, veluzaCard, wiglettCard, wugtrioCard
} from "./cards/fixed-cards-3";
import {
ARCTIBAX_NAMES, BAXCALIBUR_NAMES, CHIENPAO_NAMES, CHIYU_NAMES, DIPPLIN_NAMES,
FEZANDIPITI_NAMES, FRIGIBAX_NAMES, GHOLDENGO_NAMES, GIMMIGHOUL_NAMES, HYDRAPPLE_NAMES,
IRONBUNDLE_NAMES, IRONHANDS_NAMES, IRONJUGULIS_NAMES, IRONLEAVES_NAMES, IRONMOTH_NAMES,
IRONTHORNS_NAMES, IRONTREADS_NAMES, IRONVALIANT_NAMES, KORAIDON_NAMES, MIRAIDON_NAMES,
MUNKIDORI_NAMES, OGERPON_NAMES, OKIDOGI_NAMES, PECHARUNT_NAMES, POLTCHAGEIST_NAMES,
ROARINGMOON_NAMES, SANDYSHOCKS_NAMES, SINISTCHA_NAMES, TERAPAGOS_NAMES, TINGLU_NAMES,
WALKINGWAKE_NAMES, WOCHIEN_NAMES, arctibaxCard, baxcaliburCard, chienpaoCard, chiyuCard,
dipplinCard, fezandipitiCard, frigibaxCard, gholdengoCard, gimmighoulCard, hydrappleCard,
ironbundleCard, ironhandsCard, ironjugulisCard, ironleavesCard, ironmothCard, ironthornsCard,
irontreadsCard, ironvaliantCard, koraidonCard, miraidonCard, munkidoriCard, ogerponCard,
okidogiCard, pecharuntCard, poltchageistCard, roaringmoonCard, sandyshocksCard, sinistchaCard,
slitherwingCard, terapagosCard, tingluCard, walkingwakeCard, wochienCard
} from "./cards/fixed-cards-4";
import "./cards/alias-register-2"; // 別名の正規名登録（追加）
import "./cards/fixed-cards-5"; // 固定カード（ヒーローバンクほか）
import "./cards/fixed-cards-6"; // 固定カード（ヒーローバンクほか）（続き）
import "./cards/fixed-cards-7"; // 固定カード（ヒーローバンクほか）（続き）
import "./cards/series-defs"; // 作品別DEFSテーブル
import "./cards/series-defs-2"; // 作品別DEFSテーブル（続き）
import "./cards/series-defs-3"; // 作品別DEFSテーブル（続き）
import "./cards/series-defs-4"; // 作品別DEFSテーブル（続き）
import "./cards/series-defs-5"; // 作品別DEFSテーブル（続き）
import "./cards/series-defs-6"; // 作品別DEFSテーブル（続き）
import "./cards/series-defs-7"; // 作品別DEFSテーブル（続き）
import "./cards/series-defs-8"; // 作品別DEFSテーブル（続き）
import "./cards/series-defs-9"; // 作品別DEFSテーブル（続き）
import { generateSeriesBatchCard } from "./cards/series-dispatch";
import { recentFixedCard } from "./cards/recent-dispatch";
import { YW3_HP } from "./cards/youkaiwatch3-20261223"; // nda-yw3-100-v1
import { BLEACH_HP } from "./cards/bleach-20261223"; // nda-bleach-100-v1
import { BLEACH2_HP } from "./cards/bleach2-20261223"; // nda-bleach-200-v1
import { HEROACA_HP } from "./cards/heroaca-20261223"; // nda-heroaca-99-v1
import { HEROACA2_HP } from "./cards/heroaca2-20261223"; // nda-heroaca-200-v1
import { KIMETSU_HP } from "./cards/kimetsu-20261223"; // nda-kimetsu-100-v1
import { HAIKYUU_HP } from "./cards/haikyuu-20261223"; // nda-haikyuu-99-v1
import { GINTAMA_HP } from "./cards/gintama-20261223"; // nda-gintama-100-v1
import { SHINGEKI_HP } from "./cards/shingeki-20261224"; // nda-shingeki-100-v1
import { BLACKCLOVER_HP } from "./cards/blackclover-20261224"; // nda-blackclover-100-v1
import { TOKYOGHOUL_HP } from "./cards/tokyoghoul-20261224"; // nda-tokyoghoul-98-v1
import { ANSATSU_HP } from "./cards/ansatsu-20261224"; // nda-ansatsu-99-v1
import { DRSTONE_HP } from "./cards/ds-20261224"; // nda-drstone-100-v1
import { ENEN_HP } from "./cards/enen-20261224"; // nda-enen-100-v1
import { BLUELOCK_HP } from "./cards/bluelock-20261229"; // nda-bluelock-98-v1
import { OPM_HP } from "./cards/opm-20261229"; // nda-opm-99-v1
import { IY_HP } from "./cards/inuyasha-20261229"; // nda-inuyasha-99-v1
import { RB_HP } from "./cards/reborn-20261229"; // nda-reborn-97-v1
import { FT_HP } from "./cards/fairytail-20261229"; // nda-fairytail-100-v1
import { TS_HP } from "./cards/tensura-20261229"; // nda-tensura-100-v1
import { RZ_HP } from "./cards/rezero-20261229"; // nda-rezero-94-v1
import { SAO100_HP } from "./cards/sao-20261229"; // nda-sao-92-v1
import { OVL_HP } from "./cards/overlord-20261229"; // nda-ovl-98-v1
import { TAI_HP } from "./cards/toaru-index-20261229"; // nda-tai-86-v1
import { CN_HP } from "./cards/conan-20261229"; // nda-conan-82-v1
import { MHK_HP } from "./cards/mahouka-20261229"; // nda-mahouka-78-v1
import { TATE_HP } from "./cards/tate-20261230"; // nda-tate-96-v1
import { KORUNI_HP } from "./cards/koruni-20261224"; // nda-koruni-v1
import { ROHAN_HP } from "./cards/rohan-20261226"; // nda-rohan-v1
import { JOSUKE_HP } from "./cards/josuke-20261226"; // nda-josuke-v1
import { JOTARO_HP } from "./cards/jotaro-20261226"; // nda-jotaro-v1
import { TETO_HP } from "./cards/teto-20261227"; // nda-teto-v1
import { LILLIE_HP } from "./cards/lillie-20261227"; // nda-lillie-v1
import { AKAI_HP } from "./cards/akai-20261227"; // nda-akai-v1
import { MIKU_HP } from "./cards/miku-20261227"; // nda-miku-v1
import { CONNIE_HP } from "./cards/connie-20261227"; // nda-connie-v1
import { HIKARI_HP } from "./cards/hikari-20261227"; // nda-hikari-v1
import { MIKEY_HP } from "./cards/mikey-20261227"; // nda-mikey-v1
import { KIZUNA_HP } from "./cards/kizuna-20261227"; // nda-kizuna-v1
import { GINTOKI_HP } from "./cards/gintoki-20261227"; // nda-gintoki-v1
import { AKAZA_HP } from "./cards/akaza-20261227"; // nda-akaza-v1
import { MITSURI_HP } from "./cards/mitsuri-20261227"; // nda-mitsuri-v1
import { ZENITSU_HP } from "./cards/zenitsu-20261227"; // nda-zenitsu-v1
import { SENYA_HP } from "./cards/senya-20261227"; // nda-senya-v1
import { MARIE_HP } from "./cards/marie-20261227"; // nda-marie-v1
import { MOTOKO_HP } from "./cards/motoko-20261227"; // nda-motoko-v1
import { KORUNI_ZA_HP } from "./cards/koruni-za-20261227"; // nda-koruni-za-v1
import { ANARCHY_STOCKING_HP } from "./cards/anarchy-stocking-20261227"; // nda-anarchy-stocking-v1
import { IRIS_BW2_HP } from "./cards/iris-bw2-20261227"; // nda-iris-bw2-v1
import { YE_SHUNGUANG_HP } from "./cards/ye-shunguang-20261227"; // nda-ye-shunguang-v1
import { STEELIX_HP } from "./cards/steelix-20261227"; // nda-steelix-v2
import { RUNERIGUS_HP } from "./cards/runerigus-20261227"; // nda-runerigus-v2
import { REMIELLE_DAN_HP } from "./cards/remielle-dan-20261227"; // nda-remielle-dan-v1
import { SERPERIOR_HP } from "./cards/serperior-20261227"; // nda-serperior-v2
import { COFAGRIGUS_HP } from "./cards/cofagrigus-20261227"; // nda-cofagrigus-v2
import { EXPLOUD_HP } from "./cards/exploud-20261227"; // nda-exploud-v2
import { MEOWSCARADA_HP } from "./cards/meowscarada-20261227"; // nda-meowscarada-v2
import { SUBETE_UBAUNE_HP } from "./cards/subete-ubaune-20261227"; // nda-subete-ubaune-v1
import { SHISA_HP } from "./cards/shisa-20261227"; // nda-shisa-v2
import { KORAIDON_HP } from "./cards/koraidon-20261227"; // nda-koraidon-v2
import { MIRAIDON_HP } from "./cards/miraidon-20261227"; // nda-miraidon-v2
import { SHAGARU_HP } from "./cards/shagaru-20261227"; // nda-shagaru-v2
import { FLUTTERMANE_HP } from "./cards/fluttermane-20261227"; // nda-fluttermane-v2
import { BELLATRIX_HP } from "./cards/bellatrix-20261228"; // nda-bellatrix-v1
import { DRUM_HP } from "./cards/drum-20261228"; // nda-drum-vivant-v2
import { JANE_DOE_HP } from "./cards/jane-doe-20261228"; // nda-jane-doe-v2
import { LINDVERNE_HP } from "./cards/lindverne-20261228"; // nda-lindverne-v1
import { MOTSUAKI_GAKI_HP } from "./cards/motsuaki-gaki-20261228"; // nda-motsuaki-gaki-v1
import { IRONVALIANT_HP } from "./cards/ironvaliant-20261228"; // nda-ironvaliant-v2
import { OWARI_HP } from "./cards/owari-20261228"; // nda-owari-v1
import { UMBREON_HP } from "./cards/umbreon-20261228"; // nda-umbreon-v2
import { YVONNE_HP } from "./cards/yvonne-20261228"; // nda-yvonne-v1
import { SEIKA_ZA_HP } from "./cards/seika-za-20261228"; // nda-seika-za-v1
import { SCORPIAD_HP } from "./cards/scorpiad-20261228"; // nda-scorpiad-v1
import { VIDEL_HP } from "./cards/videl-20261228"; // nda-videl-v1
import { GENOS_HP } from "./cards/genos-20261229"; // nda-genos-v2
import { GOJO_HP } from "./cards/gojo-20261229"; // nda-gojo-v2
import { TOJI_HP } from "./cards/toji-20261229"; // nda-toji-v2
import { REI_CARDS_HP } from "./cards/rei-cards-20261228"; // nda-rei-cards-v1
import { TUTORIAL_FOES_HP } from "./cards/tutorial-foes-20261229"; // nda-tutorial-foes-v1
import { SORCERER_HP } from "./cards/sorcerer-20261228"; // nda-sorcerer-mission-v1
import { YVELTAL_HP } from "./cards/yveltal-20261228"; // nda-yveltal-v2
import { LINNAY_HP } from "./cards/linnay-20261227"; // nda-linnay-v1
import { VERONICA_HP } from "./cards/veronica-20261227"; // nda-veronica-v1
import { KAMEN_RIDER_DEFS } from "./cards/kamen-rider";
import { SENTAI_DEFS } from "./cards/sentai";
import { PRECURE_DEFS } from "./cards/precure";
import { BSD_DEFS } from "./cards/bsd"; // nda-bsd50-v1
import { YAIBA_DEFS } from "./cards/yaiba"; // nda-yaiba30-v1
import { FFX_DEFS } from "./cards/ffx"; // nda-ffx-c-v1
import { DQM4_DEFS } from "./cards/dqm4"; // nda-dqm4-580-v1
import { DQM3_DEFS } from "./cards/dqm3"; // nda-dqm3-120-v1
import { DQMSL_DEFS } from "./cards/dqmsl"; // nda-dqmsl-910-v1
import { IRURUKA_DEFS } from "./cards/iruruka"; // nda-iruruka-476-v1
const KAMEN_RIDER_SPECIES = new Set(KAMEN_RIDER_DEFS.map((d) => d.species));
const SENTAI_SPECIES = new Set(SENTAI_DEFS.map((d) => d.species));
const PRECURE_SPECIES = new Set(PRECURE_DEFS.map((d) => d.species));
const BSD_SPECIES = new Set(BSD_DEFS.map((d) => d.species)); // nda-bsd50-v1
const YAIBA_SPECIES = new Set(YAIBA_DEFS.map((d) => d.species)); // nda-yaiba30-v1
const FFX_SPECIES = new Set(FFX_DEFS.map((d) => d.species)); // nda-ffx-c-v1
const DQM4_SPECIES = new Set(DQM4_DEFS.map((d) => d.species)); // nda-dqm4-580-v1
const DQM3_SPECIES = new Set(DQM3_DEFS.map((d) => d.species)); // nda-dqm3-120-v1
const DQMSL_SPECIES = new Set(DQMSL_DEFS.map((d) => d.species)); // nda-dqmsl-910-v1
const IRURUKA_SPECIES = new Set(IRURUKA_DEFS.map((d) => d.species)); // nda-iruruka-476-v1

function generateFromNameInner(rawName) {
  // 生の名前でも直近固定を先に当てる: ムクは正規名変換で
  // ムク（ドラえもん）に寄ってしまうため (2026-12-18)。
  const recentFixedRaw = recentFixedCard(String(rawName).trim());
  if (recentFixedRaw)
    return recentFixedRaw;
  const name = canonicalNameFor(rawName);
  // 直近固定カード (player specs 2026-12-18) は全ての
  // 旧定義・バッチより先に解決する。後ろに置くと同名の
  // 旧カード (サザンドラ等) が先に当たって新仕様・新絵が
  // 反映されなかった (2026-12-18 15:54 指摘)。
  const recentFixedFirst = ["ガラルのマスタード", "Mustard"].includes(String(rawName).trim()) ? null : recentFixedCard(name); // nda-heroaca-99-v1 ポケモンのマスタード側
  if (recentFixedFirst)
    return recentFixedFirst;
  if (PIKACHU_GMAX_NAMES.includes(name))
    return pikachuGigantamaxCard(name);
  if (name === "ピカチュウ" || name === "ぴかちゅう")
    return pikachuCard(name);
  if (name === "サトシ" || name === "サトシ（ポケットモンスター）" || name === "ポケットモンスターのサトシ" || name === "Ash Ketchum")
    return satoshiCard(name);
  if (name === "フシギダネ")
    return bulbasaurCard(name);
  if (IVYSAUR_NAMES.includes(name))
    return ivysaurCard(name);
  if (VENUSAUR_GMAX_NAMES.includes(name))
    return venusaurGigantamaxCard(name);
  if (VENUSAUR_NAMES.includes(name))
    return venusaurCard(name);
  if (CHARMANDER_NAMES.includes(name))
    return charmanderCard(name);
  if (CHARMELEON_NAMES.includes(name))
    return charmeleonCard(name);
  if (CHARIZARD_GMAX_NAMES.includes(name))
    return charizardGigantamaxCard(name);
  if (CHARIZARD_NAMES.includes(name))
    return charizardCard(name);
  if (TREECKO_NAMES.includes(name))
    return treeckoCard(name);
  if (GROVYLE_NAMES.includes(name))
    return grovyleCard(name);
  if (SCEPTILE_NAMES.includes(name))
    return sceptileCard(name);
  if (TORCHIC_NAMES.includes(name))
    return torchicCard(name);
  if (COMBUSKEN_NAMES.includes(name))
    return combuskenCard(name);
  if (BLAZIKEN_NAMES.includes(name))
    return blazikenCard(name);
  if (MUDKIP_NAMES.includes(name))
    return mudkipCard(name);
  if (MARSHTOMP_NAMES.includes(name))
    return marshtompCard(name);
  if (SWAMPERT_NAMES.includes(name))
    return swampertCard(name);
  if (POOCHYENA_NAMES.includes(name))
    return poochyenaCard(name);
  if (MIGHTYENA_NAMES.includes(name))
    return mightyenaCard(name);
  if (ZIGZAGOON_NAMES.includes(name))
    return zigzagoonCard(name);
  if (LINOONE_NAMES.includes(name))
    return linooneCard(name);
  if (GZIGZAGOON_NAMES.includes(name))
    return gzigzagoonCard(name);
  if (GLINOONE_NAMES.includes(name))
    return glinooneCard(name);
  if (OBSTAGOON_NAMES.includes(name))
    return obstagoonCard(name);
  if (WURMPLE_NAMES.includes(name))
    return wurmpleCard(name);
  if (SILCOON_NAMES.includes(name))
    return silcoonCard(name);
  if (BEAUTIFLY_NAMES.includes(name))
    return beautiflyCard(name);
  if (CASCOON_NAMES.includes(name))
    return cascoonCard(name);
  if (DUSTOX_NAMES.includes(name))
    return dustoxCard(name);
  if (LOTAD_NAMES.includes(name))
    return lotadCard(name);
  if (LOMBRE_NAMES.includes(name))
    return lombreCard(name);
  if (LUDICOLO_NAMES.includes(name))
    return ludicoloCard(name);
  if (SEEDOT_NAMES.includes(name))
    return seedotCard(name);
  if (NUZLEAF_NAMES.includes(name))
    return nuzleafCard(name);
  if (SHIFTRY_NAMES.includes(name))
    return shiftryCard(name);
  if (TAILLOW_NAMES.includes(name))
    return taillowCard(name);
  if (SWELLOW_NAMES.includes(name))
    return swellowCard(name);
  if (WINGULL_NAMES.includes(name))
    return wingullCard(name);
  if (PELIPPER_NAMES.includes(name))
    return pelipperCard(name);
  if (RALTS_NAMES.includes(name))
    return raltsCard(name);
  if (KIRLIA_NAMES.includes(name))
    return kirliaCard(name);
  if (GARDEVOIR_NAMES.includes(name))
    return gardevoirCard(name);
  if (GALLADE_NAMES.includes(name))
    return galladeCard(name);
  if (SURSKIT_NAMES.includes(name))
    return surskitCard(name);
  if (MASQUERAIN_NAMES.includes(name))
    return masquerainCard(name);
  if (SHROOMISH_NAMES.includes(name))
    return shroomishCard(name);
  if (BRELOOM_NAMES.includes(name))
    return breloomCard(name);
  if (SLAKOTH_NAMES.includes(name))
    return slakothCard(name);
  if (VIGOROTH_NAMES.includes(name))
    return vigorothCard(name);
  if (SLAKING_NAMES.includes(name))
    return slakingCard(name);
  if (NINCADA_NAMES.includes(name))
    return nincadaCard(name);
  if (NINJASK_NAMES.includes(name))
    return ninjaskCard(name);
  if (SHEDINJA_NAMES.includes(name))
    return shedinjaCard(name);
  if (WHISMUR_NAMES.includes(name))
    return whismurCard(name);
  if (LOUDRED_NAMES.includes(name))
    return loudredCard(name);
  if (EXPLOUD_NAMES.includes(name))
    return exploudCard(name);
  if (MAKUHITA_NAMES.includes(name))
    return makuhitaCard(name);
  if (HARIYAMA_NAMES.includes(name))
    return hariyamaCard(name);
  if (AZURILL_NAMES.includes(name))
    return azurillCard(name);
  if (NOSEPASS_NAMES.includes(name))
    return nosepassCard(name);
  if (PROBOPASS_NAMES.includes(name))
    return probopassCard(name);
  if (SKITTY_NAMES.includes(name))
    return skittyCard(name);
  if (DELCATTY_NAMES.includes(name))
    return delcattyCard(name);
  if (SABLEYE_NAMES.includes(name))
    return sableyeCard(name);
  if (MAWILE_NAMES.includes(name))
    return mawileCard(name);
  if (ARON_NAMES.includes(name))
    return aronCard(name);
  if (LAIRON_NAMES.includes(name))
    return laironCard(name);
  if (AGGRON_NAMES.includes(name))
    return aggronCard(name);
  if (MEDITITE_NAMES.includes(name))
    return medititeCard(name);
  if (MEDICHAM_NAMES.includes(name))
    return medichamCard(name);
  if (ELECTRIKE_NAMES.includes(name))
    return electrikeCard(name);
  if (MANECTRIC_NAMES.includes(name))
    return manectricCard(name);
  if (PLUSLE_NAMES.includes(name))
    return plusleCard(name);
  if (MINUN_NAMES.includes(name))
    return minunCard(name);
  if (VOLBEAT_NAMES.includes(name))
    return volbeatCard(name);
  if (ILLUMISE_NAMES.includes(name))
    return illumiseCard(name);
  if (ROSELIA_NAMES.includes(name))
    return roseliaCard(name);
  if (ROSERADE_NAMES.includes(name))
    return roseradeCard(name);
  if (GULPIN_NAMES.includes(name))
    return gulpinCard(name);
  if (SWALOT_NAMES.includes(name))
    return swalotCard(name);
  if (CARVANHA_NAMES.includes(name))
    return carvanhaCard(name);
  if (SHARPEDO_NAMES.includes(name))
    return sharpedoCard(name);
  if (WAILMER_NAMES.includes(name))
    return wailmerCard(name);
  if (WAILORD_NAMES.includes(name))
    return wailordCard(name);
  if (NUMEL_NAMES.includes(name))
    return numelCard(name);
  if (CAMERUPT_NAMES.includes(name))
    return cameruptCard(name);
  if (TORKOAL_NAMES.includes(name))
    return torkoalCard(name);
  if (SPOINK_NAMES.includes(name))
    return spoinkCard(name);
  if (GRUMPIG_NAMES.includes(name))
    return grumpigCard(name);
  if (SPINDA_NAMES.includes(name))
    return spindaCard(name);
  if (TRAPINCH_NAMES.includes(name))
    return trapinchCard(name);
  if (VIBRAVA_NAMES.includes(name))
    return vibravaCard(name);
  if (FLYGON_NAMES.includes(name))
    return flygonCard(name);
  if (CACNEA_NAMES.includes(name))
    return cacneaCard(name);
  if (CACTURNE_NAMES.includes(name))
    return cacturneCard(name);
  if (SWABLU_NAMES.includes(name))
    return swabluCard(name);
  if (ALTARIA_NAMES.includes(name))
    return altariaCard(name);
  if (ZANGOOSE_NAMES.includes(name))
    return zangooseCard(name);
  if (SEVIPER_NAMES.includes(name))
    return seviperCard(name);
  if (LUNATONE_NAMES.includes(name))
    return lunatoneCard(name);
  if (SOLROCK_NAMES.includes(name))
    return solrockCard(name);
  if (BARBOACH_NAMES.includes(name))
    return barboachCard(name);
  if (WHISCASH_NAMES.includes(name))
    return whiscashCard(name);
  if (CORPHISH_NAMES.includes(name))
    return corphishCard(name);
  if (CRAWDAUNT_NAMES.includes(name))
    return crawdauntCard(name);
  if (BALTOY_NAMES.includes(name))
    return baltoyCard(name);
  if (CLAYDOL_NAMES.includes(name))
    return claydolCard(name);
  if (LILEEP_NAMES.includes(name))
    return lileepCard(name);
  if (CRADILY_NAMES.includes(name))
    return cradilyCard(name);
  if (ANORITH_NAMES.includes(name))
    return anorithCard(name);
  if (ARMALDO_NAMES.includes(name))
    return armaldoCard(name);
  if (FEEBAS_NAMES.includes(name))
    return feebasCard(name);
  if (MILOTIC_NAMES.includes(name))
    return miloticCard(name);
  if (CASTFORM_NAMES.includes(name))
    return castformCard(name);
  if (KECLEON_NAMES.includes(name))
    return kecleonCard(name);
  if (SHUPPET_NAMES.includes(name))
    return shuppetCard(name);
  if (BANETTE_NAMES.includes(name))
    return banetteCard(name);
  if (DUSKULL_NAMES.includes(name))
    return duskullCard(name);
  if (DUSCLOPS_NAMES.includes(name))
    return dusclopsCard(name);
  if (DUSKNOIR_NAMES.includes(name))
    return dusknoirCard(name);
  if (TROPIUS_NAMES.includes(name))
    return tropiusCard(name);
  if (CHIMECHO_NAMES.includes(name))
    return chimechoCard(name);
  if (ABSOL_NAMES.includes(name))
    return absolCard(name);
  if (WYNAUT_NAMES.includes(name))
    return wynautCard(name);
  if (SNORUNT_NAMES.includes(name))
    return snoruntCard(name);
  if (GLALIE_NAMES.includes(name))
    return glalieCard(name);
  if (FROSLASS_NAMES.includes(name))
    return froslassCard(name);
  if (SPHEAL_NAMES.includes(name))
    return sphealCard(name);
  if (SEALEO_NAMES.includes(name))
    return sealeoCard(name);
  if (WALREIN_NAMES.includes(name))
    return walreinCard(name);
  if (CLAMPERL_NAMES.includes(name))
    return clamperlCard(name);
  if (HUNTAIL_NAMES.includes(name))
    return huntailCard(name);
  if (GOREBYSS_NAMES.includes(name))
    return gorebyssCard(name);
  if (RELICANTH_NAMES.includes(name))
    return relicanthCard(name);
  if (LUVDISC_NAMES.includes(name))
    return luvdiscCard(name);
  if (BAGON_NAMES.includes(name))
    return bagonCard(name);
  if (SHELGON_NAMES.includes(name))
    return shelgonCard(name);
  if (SALAMENCE_NAMES.includes(name))
    return salamenceCard(name);
  if (BELDUM_NAMES.includes(name))
    return beldumCard(name);
  if (METANG_NAMES.includes(name))
    return metangCard(name);
  if (REGIROCK_NAMES.includes(name))
    return regirockCard(name);
  if (REGICE_NAMES.includes(name))
    return regiceCard(name);
  if (REGISTEEL_NAMES.includes(name))
    return registeelCard(name);
  if (LATIAS_NAMES.includes(name))
    return latiasCard(name);
  if (LATIOS_NAMES.includes(name))
    return latiosCard(name);
  if (KYOGRE_NAMES.includes(name))
    return kyogreCard(name);
  if (GROUDON_NAMES.includes(name))
    return groudonCard(name);
  if (RAYQUAZA_NAMES.includes(name))
    return rayquazaCard(name);
  if (JIRACHI_NAMES.includes(name))
    return jirachiCard(name);
  if (REGIELEKI_NAMES.includes(name))
    return regielekiCard(name); // nda-regieleki-fixed-v1
  if (REGIDRAGO_NAMES.includes(name))
    return regidragoCard(name); // nda-regidrago-fixed-v1
  if (OGERPON_TEAL_NAMES.includes(name) || OGERPON_WELLSPRING_NAMES.includes(name) ||
      OGERPON_HEARTHFLAME_NAMES.includes(name) || OGERPON_CORNERSTONE_NAMES.includes(name))
    return ogerponFormCard(name); // nda-ogerpon-masks-v1
  if (DEOXYS_NAMES.includes(name))
    return deoxysCard(name);
  if (TURTWIG_NAMES.includes(name))
    return turtwigCard(name);
  if (GROTLE_NAMES.includes(name))
    return grotleCard(name);
  if (TORTERRA_NAMES.includes(name))
    return torterraCard(name);
  if (CHIMCHAR_NAMES.includes(name))
    return chimcharCard(name);
  if (MONFERNO_NAMES.includes(name))
    return monfernoCard(name);
  if (INFERNAPE_NAMES.includes(name))
    return infernapeCard(name);
  if (PIPLUP_NAMES.includes(name))
    return piplupCard(name);
  if (PRINPLUP_NAMES.includes(name))
    return prinplupCard(name);
  if (EMPOLEON_NAMES.includes(name))
    return empoleonCard(name);
  if (STARLY_NAMES.includes(name))
    return starlyCard(name);
  if (STARAVIA_NAMES.includes(name))
    return staraviaCard(name);
  if (STARAPTOR_NAMES.includes(name))
    return staraptorCard(name);
  if (BIDOOF_NAMES.includes(name))
    return bidoofCard(name);
  if (BIBAREL_NAMES.includes(name))
    return bibarelCard(name);
  if (KRICKETOT_NAMES.includes(name))
    return kricketotCard(name);
  if (KRICKETUNE_NAMES.includes(name))
    return kricketuneCard(name);
  if (SHINX_NAMES.includes(name))
    return shinxCard(name);
  if (LUXIO_NAMES.includes(name))
    return luxioCard(name);
  if (LUXRAY_NAMES.includes(name))
    return luxrayCard(name);
  if (BUDEW_NAMES.includes(name))
    return budewCard(name);
  if (CRANIDOS_NAMES.includes(name))
    return cranidosCard(name);
  if (RAMPARDOS_NAMES.includes(name))
    return rampardosCard(name);
  if (SHIELDON_NAMES.includes(name))
    return shieldonCard(name);
  if (BASTIODON_NAMES.includes(name))
    return bastiodonCard(name);
  if (BURMY_NAMES.includes(name))
    return burmyCard(name);
  if (WORMADAM_NAMES.includes(name))
    return wormadamCard(name);
  if (MOTHIM_NAMES.includes(name))
    return mothimCard(name);
  if (COMBEE_NAMES.includes(name))
    return combeeCard(name);
  if (VESPIQUEN_NAMES.includes(name))
    return vespiquenCard(name);
  if (PACHIRISU_NAMES.includes(name))
    return pachirisuCard(name);
  if (BUIZEL_NAMES.includes(name))
    return buizelCard(name);
  if (FLOATZEL_NAMES.includes(name))
    return floatzelCard(name);
  if (CHERUBI_NAMES.includes(name))
    return cherubiCard(name);
  if (CHERRIM_NAMES.includes(name))
    return cherrimCard(name);
  if (SHELLOS_NAMES.includes(name))
    return shellosCard(name);
  if (GASTRODON_NAMES.includes(name))
    return gastrodonCard(name);
  if (DRIFLOON_NAMES.includes(name))
    return drifloonCard(name);
  if (DRIFBLIM_NAMES.includes(name))
    return drifblimCard(name);
  if (BUNEARY_NAMES.includes(name))
    return bunearyCard(name);
  if (LOPUNNY_NAMES.includes(name))
    return lopunnyCard(name);
  if (MISMAGIUS_NAMES.includes(name))
    return mismagiusCard(name);
  if (GLAMEOW_NAMES.includes(name))
    return glameowCard(name);
  if (PURUGLY_NAMES.includes(name))
    return puruglyCard(name);
  if (CHINGLING_NAMES.includes(name))
    return chinglingCard(name);
  if (STUNKY_NAMES.includes(name))
    return stunkyCard(name);
  if (SKUNTANK_NAMES.includes(name))
    return skuntankCard(name);
  if (BRONZOR_NAMES.includes(name))
    return bronzorCard(name);
  if (BRONZONG_NAMES.includes(name))
    return bronzongCard(name);
  if (BONSLY_NAMES.includes(name))
    return bonslyCard(name);
  if (MIMEJR_NAMES.includes(name))
    return mimejrCard(name);
  if (HAPPINY_NAMES.includes(name))
    return happinyCard(name);
  if (CHATOT_NAMES.includes(name))
    return chatotCard(name);
  if (SPIRITOMB_NAMES.includes(name))
    return spiritombCard(name);
  if (GIBLE_NAMES.includes(name))
    return gibleCard(name);
  if (GABITE_NAMES.includes(name))
    return gabiteCard(name);
  if (GARCHOMP_NAMES.includes(name))
    return garchompCard(name);
  if (MUNCHLAX_NAMES.includes(name))
    return munchlaxCard(name);
  if (RIOLU_NAMES.includes(name))
    return rioluCard(name);
  if (LUCARIO_NAMES.includes(name))
    return lucarioCard(name);
  if (HIPPOPOTAS_NAMES.includes(name))
    return hippopotasCard(name);
  if (HIPPOWDON_NAMES.includes(name))
    return hippowdonCard(name);
  if (SKORUPI_NAMES.includes(name))
    return skorupiCard(name);
  if (DRAPION_NAMES.includes(name))
    return drapionCard(name);
  if (CROAGUNK_NAMES.includes(name))
    return croagunkCard(name);
  if (TOXICROAK_NAMES.includes(name))
    return toxicroakCard(name);
  if (FINNEON_NAMES.includes(name))
    return finneonCard(name);
  if (LUMINEON_NAMES.includes(name))
    return lumineonCard(name);
  if (SNOVER_NAMES.includes(name))
    return snoverCard(name);
  if (ABOMASNOW_NAMES.includes(name))
    return abomasnowCard(name);
  if (MAGNEZONE_NAMES.includes(name))
    return magnezoneCard(name);
  if (LICKILICKY_NAMES.includes(name))
    return lickilickyCard(name);
  if (RHYPERIOR_NAMES.includes(name))
    return rhyperiorCard(name);
  if (TANGROWTH_NAMES.includes(name))
    return tangrowthCard(name);
  if (ELECTIVIRE_NAMES.includes(name))
    return electivireCard(name);
  if (MAGMORTAR_NAMES.includes(name))
    return magmortarCard(name);
  if (LEAFEON_NAMES.includes(name))
    return leafeonCard(name);
  if (GLACEON_NAMES.includes(name))
    return glaceonCard(name);
  if (ROTOM_NAMES.includes(name))
    return rotomCard(name);
  if (UXIE_NAMES.includes(name))
    return uxieCard(name);
  if (MESPRIT_NAMES.includes(name))
    return mespritCard(name);
  if (AZELF_NAMES.includes(name))
    return azelfCard(name);
  if (DIALGA_NAMES.includes(name))
    return dialgaCard(name);
  if (PALKIA_NAMES.includes(name))
    return palkiaCard(name);
  if (HEATRAN_NAMES.includes(name))
    return heatranCard(name);
  if (REGIGIGAS_NAMES.includes(name))
    return regigigasCard(name);
  if (GIRATINA_NAMES.includes(name))
    return giratinaCard(name);
  if (CRESSELIA_NAMES.includes(name))
    return cresseliaCard(name);
  if (PHIONE_NAMES.includes(name))
    return phioneCard(name);
  if (MANAPHY_NAMES.includes(name))
    return manaphyCard(name);
  if (DARKRAI_NAMES.includes(name))
    return darkraiCard(name);
  if (SHAYMIN_NAMES.includes(name))
    return shayminCard(name);
  if (ARCEUS_NAMES.includes(name))
    return arceusCard(name);
  if (VICTINI_NAMES.includes(name))
    return victiniCard(name);
  if (SNIVY_NAMES.includes(name))
    return snivyCard(name);
  if (SERVINE_NAMES.includes(name))
    return servineCard(name);
  if (SERPERIOR_NAMES.includes(name))
    return serperiorCard(name);
  if (TEPIG_NAMES.includes(name))
    return tepigCard(name);
  if (PIGNITE_NAMES.includes(name))
    return pigniteCard(name);
  if (EMBOAR_NAMES.includes(name))
    return emboarCard(name);
  if (OSHAWOTT_NAMES.includes(name))
    return oshawottCard(name);
  if (DEWOTT_NAMES.includes(name))
    return dewottCard(name);
  if (SAMUROTT_NAMES.includes(name))
    return samurottCard(name);
  if (HSAMUROTT_NAMES.includes(name))
    return hsamurottCard(name);
  if (PATRAT_NAMES.includes(name))
    return patratCard(name);
  if (WATCHOG_NAMES.includes(name))
    return watchogCard(name);
  if (LILLIPUP_NAMES.includes(name))
    return lillipupCard(name);
  if (HERDIER_NAMES.includes(name))
    return herdierCard(name);
  if (STOUTLAND_NAMES.includes(name))
    return stoutlandCard(name);
  if (PURRLOIN_NAMES.includes(name))
    return purrloinCard(name);
  if (LIEPARD_NAMES.includes(name))
    return liepardCard(name);
  if (PANSAGE_NAMES.includes(name))
    return pansageCard(name);
  if (SIMISAGE_NAMES.includes(name))
    return simisageCard(name);
  if (PANSEAR_NAMES.includes(name))
    return pansearCard(name);
  if (SIMISEAR_NAMES.includes(name))
    return simisearCard(name);
  if (PANPOUR_NAMES.includes(name))
    return panpourCard(name);
  if (SIMIPOUR_NAMES.includes(name))
    return simipourCard(name);
  if (MUNNA_NAMES.includes(name))
    return munnaCard(name);
  if (MUSHARNA_NAMES.includes(name))
    return musharnaCard(name);
  if (PIDOVE_NAMES.includes(name))
    return pidoveCard(name);
  if (TRANQUILL_NAMES.includes(name))
    return tranquillCard(name);
  if (UNFEZANT_NAMES.includes(name))
    return unfezantCard(name);
  if (BLITZLE_NAMES.includes(name))
    return blitzleCard(name);
  if (ZEBSTRIKA_NAMES.includes(name))
    return zebstrikaCard(name);
  if (ROGGENROLA_NAMES.includes(name))
    return roggenrolaCard(name);
  if (BOLDORE_NAMES.includes(name))
    return boldoreCard(name);
  if (GIGALITH_NAMES.includes(name))
    return gigalithCard(name);
  if (WOOBAT_NAMES.includes(name))
    return woobatCard(name);
  if (SWOOBAT_NAMES.includes(name))
    return swoobatCard(name);
  if (DRILBUR_NAMES.includes(name))
    return drilburCard(name);
  if (EXCADRILL_NAMES.includes(name))
    return excadrillCard(name);
  if (AUDINO_NAMES.includes(name))
    return audinoCard(name);
  if (TIMBURR_NAMES.includes(name))
    return timburrCard(name);
  if (GURDURR_NAMES.includes(name))
    return gurdurrCard(name);
  if (CONKELDURR_NAMES.includes(name))
    return conkeldurrCard(name);
  if (TYMPOLE_NAMES.includes(name))
    return tympoleCard(name);
  if (PALPITOAD_NAMES.includes(name))
    return palpitoadCard(name);
  if (SEISMITOAD_NAMES.includes(name))
    return seismitoadCard(name);
  if (THROH_NAMES.includes(name))
    return throhCard(name);
  if (SAWK_NAMES.includes(name))
    return sawkCard(name);
  if (SEWADDLE_NAMES.includes(name))
    return sewaddleCard(name);
  if (SWADLOON_NAMES.includes(name))
    return swadloonCard(name);
  if (LEAVANNY_NAMES.includes(name))
    return leavannyCard(name);
  if (VENIPEDE_NAMES.includes(name))
    return venipedeCard(name);
  if (WHIRLIPEDE_NAMES.includes(name))
    return whirlipedeCard(name);
  if (SCOLIPEDE_NAMES.includes(name))
    return scolipedeCard(name);
  if (COTTONEE_NAMES.includes(name))
    return cottoneeCard(name);
  if (WHIMSICOTT_NAMES.includes(name))
    return whimsicottCard(name);
  if (PETILIL_NAMES.includes(name))
    return petililCard(name);
  if (LILLIGANT_NAMES.includes(name))
    return lilligantCard(name);
  if (HLILLIGANT_NAMES.includes(name))
    return hlilligantCard(name);
  if (BASCULIN_NAMES.includes(name))
    return basculinCard(name);
  if (BASCULEGION_NAMES.includes(name))
    return basculegionCard(name);
  if (SANDILE_NAMES.includes(name))
    return sandileCard(name);
  if (KROKOROK_NAMES.includes(name))
    return krokorokCard(name);
  if (KROOKODILE_NAMES.includes(name))
    return krookodileCard(name);
  if (DARUMAKA_NAMES.includes(name))
    return darumakaCard(name);
  if (DARMANITAN_NAMES.includes(name))
    return darmanitanCard(name);
  if (GDARUMAKA_NAMES.includes(name))
    return gdarumakaCard(name);
  if (GDARMANITAN_NAMES.includes(name))
    return gdarmanitanCard(name);
  if (MARACTUS_NAMES.includes(name))
    return maractusCard(name);
  if (DWEBBLE_NAMES.includes(name))
    return dwebbleCard(name);
  if (CRUSTLE_NAMES.includes(name))
    return crustleCard(name);
  if (SCRAGGY_NAMES.includes(name))
    return scraggyCard(name);
  if (SCRAFTY_NAMES.includes(name))
    return scraftyCard(name);
  if (SIGILYPH_NAMES.includes(name))
    return sigilyphCard(name);
  if (YAMASK_NAMES.includes(name))
    return yamaskCard(name);
  if (COFAGRIGUS_NAMES.includes(name))
    return cofagrigusCard(name);
  if (GYAMASK_NAMES.includes(name))
    return gyamaskCard(name);
  if (RUNERIGUS_NAMES.includes(name))
    return runerigusCard(name);
  if (TIRTOUGA_NAMES.includes(name))
    return tirtougaCard(name);
  if (CARRACOSTA_NAMES.includes(name))
    return carracostaCard(name);
  if (ARCHEN_NAMES.includes(name))
    return archenCard(name);
  if (ARCHEOPS_NAMES.includes(name))
    return archeopsCard(name);
  if (TRUBBISH_NAMES.includes(name))
    return trubbishCard(name);
  if (GARBODOR_GMAX_NAMES.includes(name))
    return garbodorGigantamaxCard(name);
  if (GARBODOR_NAMES.includes(name))
    return garbodorCard(name);
  if (ZORUA_NAMES.includes(name))
    return zoruaCard(name);
  if (ZOROARK_NAMES.includes(name))
    return zoroarkCard(name);
  if (HZORUA_NAMES.includes(name))
    return hzoruaCard(name);
  if (HZOROARK_NAMES.includes(name))
    return hzoroarkCard(name);
  if (MINCCINO_NAMES.includes(name))
    return minccinoCard(name);
  if (CINCCINO_NAMES.includes(name))
    return cinccinoCard(name);
  if (GOTHITA_NAMES.includes(name))
    return gothitaCard(name);
  if (GOTHORITA_NAMES.includes(name))
    return gothoritaCard(name);
  if (GOTHITELLE_NAMES.includes(name))
    return gothitelleCard(name);
  if (SOLOSIS_NAMES.includes(name))
    return solosisCard(name);
  if (DUOSION_NAMES.includes(name))
    return duosionCard(name);
  if (REUNICLUS_NAMES.includes(name))
    return reuniclusCard(name);
  if (DUCKLETT_NAMES.includes(name))
    return ducklettCard(name);
  if (SWANNA_NAMES.includes(name))
    return swannaCard(name);
  if (VANILLITE_NAMES.includes(name))
    return vanilliteCard(name);
  if (VANILLISH_NAMES.includes(name))
    return vanillishCard(name);
  if (VANILLUXE_NAMES.includes(name))
    return vanilluxeCard(name);
  if (DEERLING_NAMES.includes(name))
    return deerlingCard(name);
  if (SAWSBUCK_NAMES.includes(name))
    return sawsbuckCard(name);
  if (EMOLGA_NAMES.includes(name))
    return emolgaCard(name);
  if (KARRABLAST_NAMES.includes(name))
    return karrablastCard(name);
  if (ESCAVALIER_NAMES.includes(name))
    return escavalierCard(name);
  if (FOONGUS_NAMES.includes(name))
    return foongusCard(name);
  if (AMOONGUSS_NAMES.includes(name))
    return amoongussCard(name);
  if (FRILLISH_NAMES.includes(name))
    return frillishCard(name);
  if (JELLICENT_NAMES.includes(name))
    return jellicentCard(name);
  if (ALOMOMOLA_NAMES.includes(name))
    return alomomolaCard(name);
  if (JOLTIK_NAMES.includes(name))
    return joltikCard(name);
  if (GALVANTULA_NAMES.includes(name))
    return galvantulaCard(name);
  if (FERROSEED_NAMES.includes(name))
    return ferroseedCard(name);
  if (FERROTHORN_NAMES.includes(name))
    return ferrothornCard(name);
  if (KLINK_NAMES.includes(name))
    return klinkCard(name);
  if (KLANG_NAMES.includes(name))
    return klangCard(name);
  if (KLINKLANG_NAMES.includes(name))
    return klinklangCard(name);
  if (TYNAMO_NAMES.includes(name))
    return tynamoCard(name);
  if (EELEKTRIK_NAMES.includes(name))
    return eelektrikCard(name);
  if (EELEKTROSS_NAMES.includes(name))
    return eelektrossCard(name);
  if (ELGYEM_NAMES.includes(name))
    return elgyemCard(name);
  if (BEHEEYEM_NAMES.includes(name))
    return beheeyemCard(name);
  if (LITWICK_NAMES.includes(name))
    return litwickCard(name);
  if (LAMPENT_NAMES.includes(name))
    return lampentCard(name);
  if (CHANDELURE_NAMES.includes(name))
    return chandelureCard(name);
  if (AXEW_NAMES.includes(name))
    return axewCard(name);
  if (FRAXURE_NAMES.includes(name))
    return fraxureCard(name);
  if (HAXORUS_NAMES.includes(name))
    return haxorusCard(name);
  if (CUBCHOO_NAMES.includes(name))
    return cubchooCard(name);
  if (BEARTIC_NAMES.includes(name))
    return bearticCard(name);
  if (CRYOGONAL_NAMES.includes(name))
    return cryogonalCard(name);
  if (SHELMET_NAMES.includes(name))
    return shelmetCard(name);
  if (ACCELGOR_NAMES.includes(name))
    return accelgorCard(name);
  if (STUNFISK_NAMES.includes(name))
    return stunfiskCard(name);
  if (GSTUNFISK_NAMES.includes(name))
    return gstunfiskCard(name);
  if (MIENFOO_NAMES.includes(name))
    return mienfooCard(name);
  if (MIENSHAO_NAMES.includes(name))
    return mienshaoCard(name);
  if (DRUDDIGON_NAMES.includes(name))
    return druddigonCard(name);
  if (GOLETT_NAMES.includes(name))
    return golettCard(name);
  if (GOLURK_NAMES.includes(name))
    return golurkCard(name);
  if (PAWNIARD_NAMES.includes(name))
    return pawniardCard(name);
  if (BISHARP_NAMES.includes(name))
    return bisharpCard(name);
  if (KINGAMBIT_NAMES.includes(name))
    return kingambitCard(name);
  if (BOUFFALANT_NAMES.includes(name))
    return bouffalantCard(name);
  if (RUFFLET_NAMES.includes(name))
    return ruffletCard(name);
  if (BRAVIARY_NAMES.includes(name))
    return braviaryCard(name);
  if (HBRAVIARY_NAMES.includes(name))
    return hbraviaryCard(name);
  if (VULLABY_NAMES.includes(name))
    return vullabyCard(name);
  if (MANDIBUZZ_NAMES.includes(name))
    return mandibuzzCard(name);
  if (HEATMOR_NAMES.includes(name))
    return heatmorCard(name);
  if (DURANT_NAMES.includes(name))
    return durantCard(name);
  if (DEINO_NAMES.includes(name))
    return deinoCard(name);
  if (ZWEILOUS_NAMES.includes(name))
    return zweilousCard(name);
  if (HYDREIGON_NAMES.includes(name))
    return hydreigonCard(name);
  if (LARVESTA_NAMES.includes(name))
    return larvestaCard(name);
  if (VOLCARONA_NAMES.includes(name))
    return volcaronaCard(name);
  if (COBALION_NAMES.includes(name))
    return cobalionCard(name);
  if (VIRIZION_NAMES.includes(name))
    return virizionCard(name);
  if (THUNDURUS_NAMES.includes(name))
    return thundurusCard(name);
  if (LANDORUS_NAMES.includes(name))
    return landorusCard(name);
  if (RESHIRAM_NAMES.includes(name))
    return reshiramCard(name);
  if (ZEKROM_NAMES.includes(name))
    return zekromCard(name);
  if (BLACK_KYUREM_NAMES.includes(name))
    return blackKyuremCard(name);
  if (META_GROUDON_NAMES.includes(name))
    return metaGroudonCard(name); // nda-meta-groudon-v1
  if (PRIMAL_GROUDON_NAMES.includes(name))
    return primalGroudonCard(name);
  if (PRIMAL_KYOGRE_NAMES.includes(name))
    return primalKyogreCard(name);
  if (DARK_DIALGA_NAMES.includes(name))
    return darkDialgaCard(name); // 闇のディアルガ (player spec 2026-12-19)
  if (MEGA_RAYQUAZA_NAMES.includes(name))
    return megaRayquazaCard(name);
  if (KYUREM_NAMES.includes(name))
    return kyuremCard(name);
  if (CALYREX_NAMES.includes(name))
    return calyrexCard(name);
  if (SPECTRIER_NAMES.includes(name))
    return spectrierCard(name);
  if (GLASTRIER_NAMES.includes(name))
    return glastrierCard(name);
  if (KELDEO_NAMES.includes(name))
    return keldeoCard(name);
  if (MELOETTA_NAMES.includes(name))
    return meloettaCard(name);
  if (GENESECT_NAMES.includes(name))
    return genesectCard(name);
  if (CHESPIN_NAMES.includes(name))
    return chespinCard(name);
  if (QUILLADIN_NAMES.includes(name))
    return quilladinCard(name);
  if (CHESNAUGHT_NAMES.includes(name))
    return chesnaughtCard(name);
  if (FENNEKIN_NAMES.includes(name))
    return fennekinCard(name);
  if (BRAIXEN_NAMES.includes(name))
    return braixenCard(name);
  if (DELPHOX_NAMES.includes(name))
    return delphoxCard(name);
  if (FROAKIE_NAMES.includes(name))
    return froakieCard(name);
  if (FROGADIER_NAMES.includes(name))
    return frogadierCard(name);
  if (GRENINJA_NAMES.includes(name))
    return greninjaCard(name);
  if (BUNNELBY_NAMES.includes(name))
    return bunnelbyCard(name);
  if (DIGGERSBY_NAMES.includes(name))
    return diggersbyCard(name);
  if (FLETCHLING_NAMES.includes(name))
    return fletchlingCard(name);
  if (FLETCHINDER_NAMES.includes(name))
    return fletchinderCard(name);
  if (TALONFLAME_NAMES.includes(name))
    return talonflameCard(name);
  if (SCATTERBUG_NAMES.includes(name))
    return scatterbugCard(name);
  if (SPEWPA_NAMES.includes(name))
    return spewpaCard(name);
  if (VIVILLON_NAMES.includes(name))
    return vivillonCard(name);
  if (LITLEO_NAMES.includes(name))
    return litleoCard(name);
  if (PYROAR_NAMES.includes(name))
    return pyroarCard(name);
  if (FLABEBE_NAMES.includes(name))
    return flabebeCard(name);
  if (AZFLOETTE_NAMES.includes(name))
    return azfloetteCard(name);
  if (FLOETTE_NAMES.includes(name))
    return floetteCard(name);
  if (FLORGES_NAMES.includes(name))
    return florgesCard(name);
  if (SKIDDO_NAMES.includes(name))
    return skiddoCard(name);
  if (GOGOAT_NAMES.includes(name))
    return gogoatCard(name);
  if (PANCHAM_NAMES.includes(name))
    return panchamCard(name);
  if (PANGORO_NAMES.includes(name))
    return pangoroCard(name);
  if (FURFROU_NAMES.includes(name))
    return furfrouCard(name);
  if (ESPURR_NAMES.includes(name))
    return espurrCard(name);
  if (MEOWSTIC_NAMES.includes(name))
    return meowsticCard(name);
  if (HONEDGE_NAMES.includes(name))
    return honedgeCard(name);
  if (DOUBLADE_NAMES.includes(name))
    return doubladeCard(name);
  if (AEGISLASH_NAMES.includes(name))
    return aegislashCard(name);
  if (SPRITZEE_NAMES.includes(name))
    return spritzeeCard(name);
  if (AROMATISSE_NAMES.includes(name))
    return aromatisseCard(name);
  if (SWIRLIX_NAMES.includes(name))
    return swirlixCard(name);
  if (SLURPUFF_NAMES.includes(name))
    return slurpuffCard(name);
  if (INKAY_NAMES.includes(name))
    return inkayCard(name);
  if (MALAMAR_NAMES.includes(name))
    return malamarCard(name);
  if (BINACLE_NAMES.includes(name))
    return binacleCard(name);
  if (BARBARACLE_NAMES.includes(name))
    return barbaracleCard(name);
  if (SKRELP_NAMES.includes(name))
    return skrelpCard(name);
  if (DRAGALGE_NAMES.includes(name))
    return dragalgeCard(name);
  if (CLAUNCHER_NAMES.includes(name))
    return clauncherCard(name);
  if (CLAWITZER_NAMES.includes(name))
    return clawitzerCard(name);
  if (HELIOPTILE_NAMES.includes(name))
    return helioptileCard(name);
  if (HELIOLISK_NAMES.includes(name))
    return helioliskCard(name);
  if (TYRUNT_NAMES.includes(name))
    return tyruntCard(name);
  if (TYRANTRUM_NAMES.includes(name))
    return tyrantrumCard(name);
  if (AMAURA_NAMES.includes(name))
    return amauraCard(name);
  if (AURORUS_NAMES.includes(name))
    return aurorusCard(name);
  if (SYLVEON_NAMES.includes(name))
    return sylveonCard(name);
  if (HAWLUCHA_NAMES.includes(name))
    return hawluchaCard(name);
  if (DEDENNE_NAMES.includes(name))
    return dedenneCard(name);
  if (CARBINK_NAMES.includes(name))
    return carbinkCard(name);
  if (GOOMY_NAMES.includes(name))
    return goomyCard(name);
  if (SLIGGOO_NAMES.includes(name))
    return sliggooCard(name);
  if (GOODRA_NAMES.includes(name))
    return goodraCard(name);
  if (HGOODRA_NAMES.includes(name))
    return hgoodraCard(name);
  if (KLEFKI_NAMES.includes(name))
    return klefkiCard(name);
  if (PHANTUMP_NAMES.includes(name))
    return phantumpCard(name);
  if (TREVENANT_NAMES.includes(name))
    return trevenantCard(name);
  if (PUMPKABOO_NAMES.includes(name))
    return pumpkabooCard(name);
  if (GOURGEIST_NAMES.includes(name))
    return gourgeistCard(name);
  if (BERGMITE_NAMES.includes(name))
    return bergmiteCard(name);
  if (AVALUGG_NAMES.includes(name))
    return avaluggCard(name);
  if (HAVALUGG_NAMES.includes(name))
    return havaluggCard(name);
  if (NOIBAT_NAMES.includes(name))
    return noibatCard(name);
  if (NOIVERN_NAMES.includes(name))
    return noivernCard(name);
  if (XERNEAS_NAMES.includes(name))
    return xerneasCard(name);
  if (YVELTAL_NAMES.includes(name))
    return yveltalCard(name);
  if (ZYGARDE_NAMES.includes(name))
    return zygardeCard(name);
  if (DIANCIE_NAMES.includes(name))
    return diancieCard(name);
  if (HOOPA_NAMES.includes(name))
    return hoopaCard(name);
  if (VOLCANION_SP_NAMES.includes(name))
    return volcanionSpCard(name);
  if (VOLCANION_NAMES.includes(name))
    return volcanionCard(name);
  if (ULTRANECROZMA_NAMES.includes(name))
    return ultranecrozmaCard(name);
  if (SPRIGATITO_NAMES.includes(name))
    return sprigatitoCard(name);
  if (FLORAGATO_NAMES.includes(name))
    return floragatoCard(name);
  if (MEOWSCARADA_NAMES.includes(name))
    return meowscaradaCard(name);
  if (FUECOCO_NAMES.includes(name))
    return fuecocoCard(name);
  if (CROCALOR_NAMES.includes(name))
    return crocalorCard(name);
  if (SKELEDIRGE_NAMES.includes(name))
    return skeledirgeCard(name);
  if (QUAXLY_NAMES.includes(name))
    return quaxlyCard(name);
  if (QUAXWELL_NAMES.includes(name))
    return quaxwellCard(name);
  if (QUAQUAVAL_NAMES.includes(name))
    return quaquavalCard(name);
  if (LECHONK_NAMES.includes(name))
    return lechonkCard(name);
  if (OINKOLOGNE_NAMES.includes(name))
    return oinkologneCard(name);
  if (TAROUNTULA_NAMES.includes(name))
    return tarountulaCard(name);
  if (SPIDOPS_NAMES.includes(name))
    return spidopsCard(name);
  if (NYMBLE_NAMES.includes(name))
    return nymbleCard(name);
  if (LOKIX_NAMES.includes(name))
    return lokixCard(name);
  if (PAWMI_NAMES.includes(name))
    return pawmiCard(name);
  if (PAWMO_NAMES.includes(name))
    return pawmoCard(name);
  if (PAWMOT_NAMES.includes(name))
    return pawmotCard(name);
  if (TANDEMAUS_NAMES.includes(name))
    return tandemausCard(name);
  if (MAUSHOLD_NAMES.includes(name))
    return mausholdCard(name);
  if (FIDOUGH_NAMES.includes(name))
    return fidoughCard(name);
  if (DACHSBUN_NAMES.includes(name))
    return dachsbunCard(name);
  if (SMOLIV_NAMES.includes(name))
    return smolivCard(name);
  if (DOLLIV_NAMES.includes(name))
    return dollivCard(name);
  if (ARBOLIVA_NAMES.includes(name))
    return arbolivaCard(name);
  if (SQUAWKABILLY_NAMES.includes(name))
    return squawkabillyCard(name);
  if (NACLI_NAMES.includes(name))
    return nacliCard(name);
  if (NACLSTACK_NAMES.includes(name))
    return naclstackCard(name);
  if (GARGANACL_NAMES.includes(name))
    return garganaclCard(name);
  if (CHARCADET_NAMES.includes(name))
    return charcadetCard(name);
  if (ARMAROUGE_NAMES.includes(name))
    return armarougeCard(name);
  if (CERULEDGE_NAMES.includes(name))
    return ceruledgeCard(name);
  if (TADBULB_NAMES.includes(name))
    return tadbulbCard(name);
  if (BELLIBOLT_NAMES.includes(name))
    return belliboltCard(name);
  if (WATTREL_NAMES.includes(name))
    return wattrelCard(name);
  if (KILOWATTREL_NAMES.includes(name))
    return kilowattrelCard(name);
  if (MASCHIFF_NAMES.includes(name))
    return maschiffCard(name);
  if (MABOSSTIFF_NAMES.includes(name))
    return mabosstiffCard(name);
  if (SHROODLE_NAMES.includes(name))
    return shroodleCard(name);
  if (GRAFAIAI_NAMES.includes(name))
    return grafaiaiCard(name);
  if (BRAMBLIN_NAMES.includes(name))
    return bramblinCard(name);
  if (BRAMBLEGHAST_NAMES.includes(name))
    return brambleghastCard(name);
  if (TOEDSCOOL_NAMES.includes(name))
    return toedscoolCard(name);
  if (TOEDSCRUEL_NAMES.includes(name))
    return toedscruelCard(name);
  if (KLAWF_NAMES.includes(name))
    return klawfCard(name);
  if (CAPSAKID_NAMES.includes(name))
    return capsakidCard(name);
  if (SCOVILLAIN_NAMES.includes(name))
    return scovillainCard(name);
  if (RELLOR_NAMES.includes(name))
    return rellorCard(name);
  if (RABSCA_NAMES.includes(name))
    return rabscaCard(name);
  if (FLITTLE_NAMES.includes(name))
    return flittleCard(name);
  if (ESPATHRA_NAMES.includes(name))
    return espathraCard(name);
  if (TINKATINK_NAMES.includes(name))
    return tinkatinkCard(name);
  if (TINKATUFF_NAMES.includes(name))
    return tinkatuffCard(name);
  if (TINKATON_NAMES.includes(name))
    return tinkatonCard(name);
  if (WIGLETT_NAMES.includes(name))
    return wiglettCard(name);
  if (WUGTRIO_NAMES.includes(name))
    return wugtrioCard(name);
  if (BOMBIRDIER_NAMES.includes(name))
    return bombirdierCard(name);
  if (FINIZEN_NAMES.includes(name))
    return finizenCard(name);
  if (PALAFIN_NAMES.includes(name))
    return palafinCard(name);
  if (VAROOM_NAMES.includes(name))
    return varoomCard(name);
  if (REVAVROOM_NAMES.includes(name))
    return revavroomCard(name);
  if (CYCLIZAR_NAMES.includes(name))
    return cyclizarCard(name);
  if (ORTHWORM_NAMES.includes(name))
    return orthwormCard(name);
  if (GLIMMET_NAMES.includes(name))
    return glimmetCard(name);
  if (GLIMMORA_NAMES.includes(name))
    return glimmoraCard(name);
  if (GREAVARD_NAMES.includes(name))
    return greavardCard(name);
  if (HOUNDSTONE_NAMES.includes(name))
    return houndstoneCard(name);
  if (FLAMIGO_NAMES.includes(name))
    return flamigoCard(name);
  if (CETODDLE_NAMES.includes(name))
    return cetoddleCard(name);
  if (CETITAN_NAMES.includes(name))
    return cetitanCard(name);
  if (VELUZA_NAMES.includes(name))
    return veluzaCard(name);
  if (DONDOZO_NAMES.includes(name))
    return dondozoCard(name);
  if (TATSUGIRI_NAMES.includes(name))
    return tatsugiriCard(name);
  if (ANNIHILAPE_NAMES.includes(name))
    return annihilapeCard(name);
  if (CLODSIRE_NAMES.includes(name))
    return clodsireCard(name);
  if (GREATTUSK_NAMES.includes(name))
    return greattuskCard(name);
  if (SCREAMTAIL_NAMES.includes(name))
    return screamtailCard(name);
  if (BRUTEBONNET_NAMES.includes(name))
    return brutebonnetCard(name);
  if (FLUTTERMANE_NAMES.includes(name))
    return fluttermaneCard(name);
  if (SLITHERWING_NAMES.includes(name))
    return slitherwingCard(name);
  if (SANDYSHOCKS_NAMES.includes(name))
    return sandyshocksCard(name);
  if (IRONTREADS_NAMES.includes(name))
    return irontreadsCard(name);
  if (IRONBUNDLE_NAMES.includes(name))
    return ironbundleCard(name);
  if (IRONHANDS_NAMES.includes(name))
    return ironhandsCard(name);
  if (IRONJUGULIS_NAMES.includes(name))
    return ironjugulisCard(name);
  if (IRONMOTH_NAMES.includes(name))
    return ironmothCard(name);
  if (IRONTHORNS_NAMES.includes(name))
    return ironthornsCard(name);
  if (FRIGIBAX_NAMES.includes(name))
    return frigibaxCard(name);
  if (ARCTIBAX_NAMES.includes(name))
    return arctibaxCard(name);
  if (BAXCALIBUR_NAMES.includes(name))
    return baxcaliburCard(name);
  if (GIMMIGHOUL_NAMES.includes(name))
    return gimmighoulCard(name);
  if (GHOLDENGO_NAMES.includes(name))
    return gholdengoCard(name);
  if (WOCHIEN_NAMES.includes(name))
    return wochienCard(name);
  if (CHIENPAO_NAMES.includes(name))
    return chienpaoCard(name);
  if (TINGLU_NAMES.includes(name))
    return tingluCard(name);
  if (CHIYU_NAMES.includes(name))
    return chiyuCard(name);
  if (ROARINGMOON_NAMES.includes(name))
    return roaringmoonCard(name);
  if (IRONVALIANT_NAMES.includes(name))
    return ironvaliantCard(name);
  if (KORAIDON_NAMES.includes(name))
    return koraidonCard(name);
  if (MIRAIDON_NAMES.includes(name))
    return miraidonCard(name);
  if (WALKINGWAKE_NAMES.includes(name))
    return walkingwakeCard(name);
  if (IRONLEAVES_NAMES.includes(name))
    return ironleavesCard(name);
  if (POLTCHAGEIST_NAMES.includes(name))
    return poltchageistCard(name);
  if (SINISTCHA_NAMES.includes(name))
    return sinistchaCard(name);
  if (DIPPLIN_NAMES.includes(name))
    return dipplinCard(name);
  if (HYDRAPPLE_NAMES.includes(name))
    return hydrappleCard(name);
  if (PECHARUNT_NAMES.includes(name))
    return pecharuntCard(name);
  if (OGERPON_NAMES.includes(name))
    return ogerponCard(name);
  if (OKIDOGI_NAMES.includes(name))
    return okidogiCard(name);
  if (MUNKIDORI_NAMES.includes(name))
    return munkidoriCard(name);
  if (FEZANDIPITI_NAMES.includes(name))
    return fezandipitiCard(name);
  if (TERAPAGOS_NAMES.includes(name))
    return terapagosCard(name);
  if (ROWLET_NAMES.includes(name))
    return rowletCard(name);
  if (DARTRIX_NAMES.includes(name))
    return dartrixCard(name);
  if (DECIDUEYE_NAMES.includes(name))
    return decidueyeCard(name);
  if (HDECIDUEYE_NAMES.includes(name))
    return hdecidueyeCard(name);
  if (LITTEN_NAMES.includes(name))
    return littenCard(name);
  if (TORRACAT_NAMES.includes(name))
    return torracatCard(name);
  if (INCINEROAR_NAMES.includes(name))
    return incineroarCard(name);
  if (POPPLIO_NAMES.includes(name))
    return popplioCard(name);
  if (BRIONNE_NAMES.includes(name))
    return brionneCard(name);
  if (PRIMARINA_NAMES.includes(name))
    return primarinaCard(name);
  if (PIKIPEK_NAMES.includes(name))
    return pikipekCard(name);
  if (TRUMBEAK_NAMES.includes(name))
    return trumbeakCard(name);
  if (TOUCANNON_NAMES.includes(name))
    return toucannonCard(name);
  if (YUNGOOS_NAMES.includes(name))
    return yungoosCard(name);
  if (GUMSHOOS_NAMES.includes(name))
    return gumshoosCard(name);
  if (GRUBBIN_NAMES.includes(name))
    return grubbinCard(name);
  if (CHARJABUG_NAMES.includes(name))
    return charjabugCard(name);
  if (VIKAVOLT_NAMES.includes(name))
    return vikavoltCard(name);
  if (CRABRAWLER_NAMES.includes(name))
    return crabrawlerCard(name);
  if (CRABOMINABLE_NAMES.includes(name))
    return crabominableCard(name);
  if (ORICORIO_NAMES.includes(name))
    return oricorioCard(name);
  if (CUTIEFLY_NAMES.includes(name))
    return cutieflyCard(name);
  if (RIBOMBEE_NAMES.includes(name))
    return ribombeeCard(name);
  if (ROCKRUFF_NAMES.includes(name))
    return rockruffCard(name);
  if (LYCANROCMIDDAY_NAMES.includes(name))
    return lycanrocmiddayCard(name);
  if (LYCANROCMIDNIGHT_NAMES.includes(name))
    return lycanrocmidnightCard(name);
  if (LYCANROCDUSK_NAMES.includes(name))
    return lycanrocduskCard(name);
  if (WISHIWASHI_NAMES.includes(name))
    return wishiwashiCard(name);
  if (MAREANIE_NAMES.includes(name))
    return mareanieCard(name);
  if (TOXAPEX_NAMES.includes(name))
    return toxapexCard(name);
  if (MUDBRAY_NAMES.includes(name))
    return mudbrayCard(name);
  if (MUDSDALE_NAMES.includes(name))
    return mudsdaleCard(name);
  if (DEWPIDER_NAMES.includes(name))
    return dewpiderCard(name);
  if (ARAQUANID_NAMES.includes(name))
    return araquanidCard(name);
  if (FOMANTIS_NAMES.includes(name))
    return fomantisCard(name);
  if (LURANTIS_NAMES.includes(name))
    return lurantisCard(name);
  if (MORELULL_NAMES.includes(name))
    return morelullCard(name);
  if (SHIINOTIC_NAMES.includes(name))
    return shiinoticCard(name);
  if (SALANDIT_NAMES.includes(name))
    return salanditCard(name);
  if (SALAZZLE_NAMES.includes(name))
    return salazzleCard(name);
  if (STUFFUL_NAMES.includes(name))
    return stuffulCard(name);
  if (BEWEAR_NAMES.includes(name))
    return bewearCard(name);
  if (BOUNSWEET_NAMES.includes(name))
    return bounsweetCard(name);
  if (STEENEE_NAMES.includes(name))
    return steeneeCard(name);
  if (TSAREENA_NAMES.includes(name))
    return tsareenaCard(name);
  if (COMFEY_NAMES.includes(name))
    return comfeyCard(name);
  if (ORANGURU_NAMES.includes(name))
    return oranguruCard(name);
  if (PASSIMIAN_NAMES.includes(name))
    return passimianCard(name);
  if (WIMPOD_NAMES.includes(name))
    return wimpodCard(name);
  if (GOLISOPOD_NAMES.includes(name))
    return golisopodCard(name);
  if (SANDYGAST_NAMES.includes(name))
    return sandygastCard(name);
  if (PALOSSAND_NAMES.includes(name))
    return palossandCard(name);
  if (PYUKUMUKU_NAMES.includes(name))
    return pyukumukuCard(name);
  if (TYPENULL_NAMES.includes(name))
    return typenullCard(name);
  if (SILVALLY_NAMES.includes(name))
    return silvallyCard(name);
  if (MINIOR_NAMES.includes(name))
    return miniorCard(name);
  if (KOMALA_NAMES.includes(name))
    return komalaCard(name);
  if (TURTONATOR_NAMES.includes(name))
    return turtonatorCard(name);
  if (TOGEDEMARU_NAMES.includes(name))
    return togedemaruCard(name);
  if (BRUXISH_NAMES.includes(name))
    return bruxishCard(name);
  if (DRAMPA_NAMES.includes(name))
    return drampaCard(name);
  if (DHELMISE_NAMES.includes(name))
    return dhelmiseCard(name);
  if (JANGMOO_NAMES.includes(name))
    return jangmooCard(name);
  if (HAKAMOO_NAMES.includes(name))
    return hakamooCard(name);
  if (KOMMOO_NAMES.includes(name))
    return kommooCard(name);
  if (TAPUKOKO_NAMES.includes(name))
    return tapukokoCard(name);
  if (TAPULELE_NAMES.includes(name))
    return tapuleleCard(name);
  if (TAPUBULU_NAMES.includes(name))
    return tapubuluCard(name);
  if (TAPUFINI_NAMES.includes(name))
    return tapufiniCard(name);
  if (COSMOG_NAMES.includes(name))
    return cosmogCard(name);
  if (COSMOEM_NAMES.includes(name))
    return cosmoemCard(name);
  if (SOLGALEO_NAMES.includes(name))
    return solgaleoCard(name);
  if (LUNALA_NAMES.includes(name))
    return lunalaCard(name);
  if (NIHILEGO_NAMES.includes(name))
    return nihilegoCard(name);
  if (BUZZWOLE_NAMES.includes(name))
    return buzzwoleCard(name);
  if (PHEROMOSA_NAMES.includes(name))
    return pheromosaCard(name);
  if (XURKITREE_NAMES.includes(name))
    return xurkitreeCard(name);
  if (CELESTEELA_NAMES.includes(name))
    return celesteelaCard(name);
  if (KARTANA_NAMES.includes(name))
    return kartanaCard(name);
  if (GUZZLORD_NAMES.includes(name))
    return guzzlordCard(name);
  if (NECROZMA_NAMES.includes(name))
    return necrozmaCard(name);
  if (MAGEARNA_NAMES.includes(name))
    return magearnaCard(name);
  if (ZERAORA_NAMES.includes(name))
    return zeraoraCard(name);
  if (MARSHADOW_NAMES.includes(name))
    return marshadowCard(name);
  if (GROOKEY_NAMES.includes(name))
    return grookeyCard(name);
  if (THWACKEY_NAMES.includes(name))
    return thwackeyCard(name);
  if (RILLABOOM_GMAX_NAMES.includes(name))
    return rillaboomGigantamaxCard(name);
  if (RILLABOOM_NAMES.includes(name))
    return rillaboomCard(name);
  if (SCORBUNNY_NAMES.includes(name))
    return scorbunnyCard(name);
  if (RABOOT_NAMES.includes(name))
    return rabootCard(name);
  if (CINDERACE_GMAX_NAMES.includes(name))
    return cinderaceGigantamaxCard(name);
  if (CINDERACE_NAMES.includes(name))
    return cinderaceCard(name);
  if (SOBBLE_NAMES.includes(name))
    return sobbleCard(name);
  if (DRIZZILE_NAMES.includes(name))
    return drizzileCard(name);
  if (INTELEON_GMAX_NAMES.includes(name))
    return inteleonGigantamaxCard(name);
  if (INTELEON_NAMES.includes(name))
    return inteleonCard(name);
  if (SKWOVET_NAMES.includes(name))
    return skwovetCard(name);
  if (GREEDENT_NAMES.includes(name))
    return greedentCard(name);
  if (ROOKIDEE_NAMES.includes(name))
    return rookideeCard(name);
  if (CORVISQUIRE_NAMES.includes(name))
    return corvisquireCard(name);
  if (CORVIKNIGHT_GMAX_NAMES.includes(name))
    return corviknightGigantamaxCard(name);
  if (CORVIKNIGHT_NAMES.includes(name))
    return corviknightCard(name);
  if (BLIPBUG_NAMES.includes(name))
    return blipbugCard(name);
  if (DOTTLER_NAMES.includes(name))
    return dottlerCard(name);
  if (ORBEETLE_GMAX_NAMES.includes(name))
    return orbeetleGigantamaxCard(name);
  if (ORBEETLE_NAMES.includes(name))
    return orbeetleCard(name);
  if (NICKIT_NAMES.includes(name))
    return nickitCard(name);
  if (THIEVUL_NAMES.includes(name))
    return thievulCard(name);
  if (GOSSIFLEUR_NAMES.includes(name))
    return gossifleurCard(name);
  if (ELDEGOSS_NAMES.includes(name))
    return eldegossCard(name);
  if (WOOLOO_NAMES.includes(name))
    return woolooCard(name);
  if (DUBWOOL_NAMES.includes(name))
    return dubwoolCard(name);
  if (CHEWTLE_NAMES.includes(name))
    return chewtleCard(name);
  if (DREDNAW_GMAX_NAMES.includes(name))
    return drednawGigantamaxCard(name);
  if (DREDNAW_NAMES.includes(name))
    return drednawCard(name);
  if (YAMPER_NAMES.includes(name))
    return yamperCard(name);
  if (BOLTUND_NAMES.includes(name))
    return boltundCard(name);
  if (ROLYCOLY_NAMES.includes(name))
    return rolycolyCard(name);
  if (CARKOL_NAMES.includes(name))
    return carkolCard(name);
  if (COALOSSAL_GMAX_NAMES.includes(name))
    return coalossalGigantamaxCard(name);
  if (COALOSSAL_NAMES.includes(name))
    return coalossalCard(name);
  if (APPLIN_NAMES.includes(name))
    return applinCard(name);
  if (FLAPPLE_GMAX_NAMES.includes(name))
    return flappleGigantamaxCard(name);
  if (FLAPPLE_NAMES.includes(name))
    return flappleCard(name);
  if (APPLETUN_GMAX_NAMES.includes(name))
    return appletunGigantamaxCard(name);
  if (APPLETUN_NAMES.includes(name))
    return appletunCard(name);
  if (SILICOBRA_NAMES.includes(name))
    return silicobraCard(name);
  if (SANDACONDA_GMAX_NAMES.includes(name))
    return sandacondaGigantamaxCard(name);
  if (SANDACONDA_NAMES.includes(name))
    return sandacondaCard(name);
  if (CRAMORANT_NAMES.includes(name))
    return cramorantCard(name);
  if (ARROKUDA_NAMES.includes(name))
    return arrokudaCard(name);
  if (BARRASKEWDA_NAMES.includes(name))
    return barraskewdaCard(name);
  if (TOXEL_NAMES.includes(name))
    return toxelCard(name);
  if (TOXTRICITY_GMAX_NAMES.includes(name))
    return toxtricityGigantamaxCard(name);
  if (TOXTRICITY_NAMES.includes(name))
    return toxtricityCard(name);
  if (SIZZLIPEDE_NAMES.includes(name))
    return sizzlipedeCard(name);
  if (CENTISKORCH_GMAX_NAMES.includes(name))
    return centiskorchGigantamaxCard(name);
  if (CENTISKORCH_NAMES.includes(name))
    return centiskorchCard(name);
  if (CLOBBOPUS_NAMES.includes(name))
    return clobbopusCard(name);
  if (GRAPPLOCT_NAMES.includes(name))
    return grapploctCard(name);
  if (SINISTEA_NAMES.includes(name))
    return sinisteaCard(name);
  if (POLTEAGEIST_NAMES.includes(name))
    return polteageistCard(name);
  if (HATENNA_NAMES.includes(name))
    return hatennaCard(name);
  if (HATTREM_NAMES.includes(name))
    return hattremCard(name);
  if (HATTERENE_GMAX_NAMES.includes(name))
    return hattereneGigantamaxCard(name);
  if (HATTERENE_NAMES.includes(name))
    return hattereneCard(name);
  if (IMPIDIMP_NAMES.includes(name))
    return impidimpCard(name);
  if (MORGREM_NAMES.includes(name))
    return morgremCard(name);
  if (GRIMMSNARL_GMAX_NAMES.includes(name))
    return grimmsnarlGigantamaxCard(name);
  if (GRIMMSNARL_NAMES.includes(name))
    return grimmsnarlCard(name);
  if (PERRSERKER_NAMES.includes(name))
    return perrserkerCard(name);
  if (CURSOLA_NAMES.includes(name))
    return cursolaCard(name);
  if (SIRFETCHD_NAMES.includes(name))
    return sirfetchdCard(name);
  if (MRRIME_NAMES.includes(name))
    return mrrimeCard(name);
  if (MILCERY_NAMES.includes(name))
    return milceryCard(name);
  if (ALCREMIE_GMAX_NAMES.includes(name))
    return alcremieGigantamaxCard(name);
  if (ALCREMIE_NAMES.includes(name))
    return alcremieCard(name);
  if (FALINKS_NAMES.includes(name))
    return falinksCard(name);
  if (PINCURCHIN_NAMES.includes(name))
    return pincurchinCard(name);
  if (SNOM_NAMES.includes(name))
    return snomCard(name);
  if (FROSMOTH_NAMES.includes(name))
    return frosmothCard(name);
  if (STONJOURNER_NAMES.includes(name))
    return stonjournerCard(name);
  if (EISCUE_NAMES.includes(name))
    return eiscueCard(name);
  if (INDEEDEE_NAMES.includes(name))
    return indeedeeCard(name);
  if (MORPEKO_NAMES.includes(name))
    return morpekoCard(name);
  if (CUFANT_NAMES.includes(name))
    return cufantCard(name);
  if (COPPERAJAH_GMAX_NAMES.includes(name))
    return copperajahGigantamaxCard(name);
  if (COPPERAJAH_NAMES.includes(name))
    return copperajahCard(name);
  if (DURALUDON_NAMES.includes(name))
    return duraludonCard(name);
  if (ARCHALUDON_NAMES.includes(name))
    return archaludonCard(name);
  if (DREEPY_NAMES.includes(name))
    return dreepyCard(name);
  if (DRAKLOAK_NAMES.includes(name))
    return drakloakCard(name);
  if (DRAGAPULT_NAMES.includes(name))
    return dragapultCard(name);
  if (ZACIAN_NAMES.includes(name))
    return zacianCard(name);
  if (ZAMAZENTA_NAMES.includes(name))
    return zamazentaCard(name);
  if (ETERNATUS_NAMES.includes(name))
    return eternatusCard(name);
  if (KUBFU_NAMES.includes(name))
    return kubfuCard(name);
  if (URSHIFU_RAPID_GMAX_NAMES.includes(name))
    return urshifuRapidGigantamaxCard(name);
  if (URSHIFU_SINGLE_GMAX_NAMES.includes(name))
    return urshifuSingleGigantamaxCard(name);
  if (URSHIFU_SINGLE_NAMES.includes(name))
    return urshifuSingleCard(name);
  if (URSHIFU_RAPID_NAMES.includes(name))
    return urshifuRapidCard(name);
  if (URSHIFU_NAMES.includes(name))
    return urshifuCard(name);
  if (ZARUDE_NAMES.includes(name))
    return zarudeCard(name);
  if (GMEOWTH_NAMES.includes(name))
    return gmeowthCard(name);
  if (GSANDSLASH_NAMES.includes(name))
    return gsandslashCard(name);
  if (GNINETALES_NAMES.includes(name))
    return gninetalesCard(name);
  if (MATEO_NAMES.includes(name))
    return mateoCard(name);
  if (GONAISHIN_NAMES.includes(name))
    return gonaishinCard(name);
  if (POMUKEN_NAMES.includes(name))
    return pomukenCard(name);
  if (MIORI_NAMES.includes(name))
    return mioriCard(name);
  if (HABUROU_NAMES.includes(name))
    return haburouCard(name);
  if (RANMA_NAMES.includes(name))
    return ranmaCard(name);
  if (RANMAONNA_NAMES.includes(name))
    return ranmaonnaCard(name);
  if (AKANE_NAMES.includes(name))
    return akaneCard(name);
  if (SHAMPOO_NAMES.includes(name))
    return shampooCard(name);
  if (RYOGA_NAMES.includes(name))
    return ryogaCard(name);
  if (UKYO_NAMES.includes(name))
    return ukyoCard(name);
  if (TATEWAKI_NAMES.includes(name))
    return tatewakiCard(name);
  if (MOUSSE_NAMES.includes(name))
    return mousseCard(name);
  if (HAPPOSAI_NAMES.includes(name))
    return happosaiCard(name);
  if (GENMA_NAMES.includes(name))
    return genmaCard(name);
  if (TAKOPI_NAMES.includes(name))
    return takopiCard(name);
  if (SHIZUKA_NAMES.includes(name))
    return shizukaCard(name);
  if (MARINA_NAMES.includes(name))
    return marinaCard(name);
  if (NAOKI_NAMES.includes(name))
    return naokiCard(name);
  if (GENOS_NAMES.includes(name))
    return genosCard(name);
  if (OPMKING_NAMES.includes(name))
    return opmKingCard(name);
  if (GAROU_NAMES.includes(name))
    return garouCard(name);
  if (TATSUMAKI_NAMES.includes(name))
    return tatsumakiCard(name);
  if (FUBUKI_NAMES.includes(name))
    return fubukiCard(name);
  if (MUMEN_NAMES.includes(name))
    return mumenCard(name);
  if (BANG_NAMES.includes(name))
    return bangCard(name);
  if (ATOMIC_NAMES.includes(name))
    return atomicCard(name);
  if (SHINJI_NAMES.includes(name))
    return shinjiCard(name);
  if (REI_NAMES.includes(name))
    return reiCard(name);
  if (name === "アスカ" || name === "あすか" || name === "Asuka")
    return asukaCard(name); // nda-asuka-two-v1: 候補選択を通らない直接解決・所持済み旧カードは惣流側へ
  if (ASUKA_NAMES.includes(name))
    return asukaCard(name);
  if (KAWORU_NAMES.includes(name))
    return kaworuCard(name);
  if (MISATO_NAMES.includes(name))
    return misatoCard(name);
  if (GENDO_NAMES.includes(name))
    return gendoCard(name);
  if (EVA01_NAMES.includes(name))
    return eva01Card(name);
  if (EVA02_NAMES.includes(name))
    return eva02Card(name);
  if (KIZUNAAI_NAMES.includes(name))
    return kizunaaiCard(name);
  if (MITO_NAMES.includes(name))
    return mitoCard(name);
  if (PEKORA_NAMES.includes(name))
    return pekoraCard(name);
  if (HOUSHOU_NAMES.includes(name))
    return houshouCard(name);
  if (SHIRAKAMI_NAMES.includes(name))
    return shirakamiCard(name);
  if (SUISEI_NAMES.includes(name))
    return suiseiCard(name);
  if (MIKO_NAMES.includes(name))
    return mikoCard(name);
  if (KORONE_NAMES.includes(name))
    return koroneCard(name);
  if (SAMANOSUKE_NAMES.includes(name))
    return samanosukeCard(name);
  if (JUBEI_NAMES.includes(name))
    return jubeiCard(name);
  if (JACQUES_NAMES.includes(name))
    return jacquesCard(name);
  if (KAEDE_NAMES.includes(name))
    return kaedeCard(name);
  if (NOBUNAGA_NAMES.includes(name))
    return nobunagaCard(name);
  if (HIDEYOSHI_NAMES.includes(name))
    return hideyoshiCard(name);
  if (RATHALOS_NAMES.includes(name))
    return rathalosCard(name);
  if (RATHIAN_NAMES.includes(name))
    return rathianCard(name);
  if (TIGREX_NAMES.includes(name))
    return tigrexCard(name);
  if (NARGACUGA_NAMES.includes(name))
    return nargacugaCard(name);
  if (ZINOGRE_NAMES.includes(name))
    return zinogreCard(name);
  if (FATALIS_NAMES.includes(name))
    return fatalisCard(name);
  if (SAIKI_NAMES.includes(name))
    return saikiCard(name);
  if (NENDOU_NAMES.includes(name))
    return nendouCard(name);
  if (KAIDOU_NAMES.includes(name))
    return kaidouCard(name);
  if (TERUHASHI_NAMES.includes(name))
    return teruhashiCard(name);
  if (KUBOYASU_NAMES.includes(name))
    return kuboyasuCard(name);
  if (TORITSUKA_NAMES.includes(name))
    return toritsukaCard(name);
  if (HARRY_NAMES.includes(name))
    return harryCard(name);
  if (RON_NAMES.includes(name))
    return ronCard(name);
  if (HERMIONE_NAMES.includes(name))
    return hermioneCard(name);
  if (NEVILLE_NAMES.includes(name))
    return nevilleCard(name);
  if (DUMBLEDORE_NAMES.includes(name))
    return dumbledoreCard(name);
  if (SNAPE_NAMES.includes(name))
    return snapeCard(name);
  if (VOLDEMORT_NAMES.includes(name))
    return voldemortCard(name);
  if (DRACO_NAMES.includes(name))
    return dracoCard(name);
  if (HAGRID_NAMES.includes(name))
    return hagridCard(name);
  if (MAOMAO_NAMES.includes(name))
    return maomaoCard(name);
  if (JINSHI_NAMES.includes(name))
    return jinshiCard(name);
  if (GAOSHUN_NAMES.includes(name))
    return gaoshunCard(name);
  if (GYOKUYOU_NAMES.includes(name))
    return gyokuyouCard(name);
  if (RIFA_NAMES.includes(name))
    return rifaCard(name);
  if (SHAORAN_NAMES.includes(name))
    return shaoranCard(name);
  if (RIHAKU_NAMES.includes(name))
    return rihakuCard(name);
  if (ROURAN_NAMES.includes(name))
    return rouranCard(name);
  if (MARIO_NAMES.includes(name))
    return marioCard(name);
  if (LUIGI_NAMES.includes(name))
    return luigiCard(name);
  if (PEACH_NAMES.includes(name))
    return peachCard(name);
  if (BOWSER_NAMES.includes(name))
    return bowserCard(name);
  if (YOSHI_NAMES.includes(name))
    return yoshiCard(name);
  if (DONKEYKONG_NAMES.includes(name))
    return donkeykongCard(name);
  if (WARIO_NAMES.includes(name))
    return warioCard(name);
  if (KINOPIO_NAMES.includes(name))
    return kinopioCard(name);
  if (CHIIKAWA_NAMES.includes(name))
    return chiikawaCard(name);
  if (HACHIWARE_NAMES.includes(name))
    return hachiwareCard(name);
  if (USAGI_NAMES.includes(name))
    return usagiCard(name);
  if (MOMONGA_NAMES.includes(name))
    return momongaCard(name);
  if (KURIMANJU_NAMES.includes(name))
    return kurimanjuCard(name);
  if (SHISA_NAMES.includes(name))
    return shisaCard(name);
  if (RAKKO_NAMES.includes(name))
    return rakkoCard(name);
  if (FURUHONYA_NAMES.includes(name))
    return furuhonyaCard(name);
  if (CONAN_NAMES.includes(name))
    return conanCard(name);
  if (SHINICHI_NAMES.includes(name))
    return shinichiCard(name);
  if (MORIRAN_NAMES.includes(name))
    return moriranCard(name);
  if (KOGORO_NAMES.includes(name))
    return kogoroCard(name);
  if (HAIBARA_NAMES.includes(name))
    return haibaraCard(name);
  if (AGASA_NAMES.includes(name))
    return agasaCard(name);
  if (HEIJI_NAMES.includes(name))
    return heijiCard(name);
  if (KAZUHA_NAMES.includes(name))
    return kazuhaCard(name);
  if (KAITOKID_NAMES.includes(name))
    return kaitokidCard(name);
  if (AMURO_NAMES.includes(name))
    return amuroCard(name);
  if (AKAI_NAMES.includes(name))
    return akaiCard(name);
  if (SERA_NAMES.includes(name))
    return seraCard(name);
  if (SONOKO_NAMES.includes(name))
    return sonokoCard(name);
  if (GIN_NAMES.includes(name))
    return ginCard(name);
  if (VERMOUTH_NAMES.includes(name))
    return vermouthCard(name);
  if (ASTA_NAMES.includes(name))
    return astaCard(name);
  if (YUNO_NAMES.includes(name))
    return yunoCard(name);
  if (NOELLE_NAMES.includes(name))
    return noelleCard(name);
  if (YAMI_NAMES.includes(name))
    return yamiCard(name);
  if (VANGEANCE_NAMES.includes(name))
    return vangeanceCard(name);
  if (JULIUS_NAMES.includes(name))
    return juliusCard(name);
  if (MAGNA_NAMES.includes(name))
    return magnaCard(name);
  if (LUCKBC_NAMES.includes(name))
    return luckbcCard(name);
  if (FINRAL_NAMES.includes(name))
    return finralCard(name);
  if (VANESSA_NAMES.includes(name))
    return vanessaCard(name);
  if (CHARMY_NAMES.includes(name))
    return charmyCard(name);
  if (GAUCHE_NAMES.includes(name))
    return gaucheCard(name);
  if (GORDON_NAMES.includes(name))
    return gordonCard(name);
  if (ZORA_NAMES.includes(name))
    return zoraCard(name);
  if (MIMOSA_NAMES.includes(name))
    return mimosaCard(name);
  if (LUFFY_NAMES.includes(name))
    return luffyCard(name);
  if (ZORO_NAMES.includes(name))
    return zoroCard(name);
  if (NAMI_NAMES.includes(name))
    return namiCard(name);
  if (USOPP_NAMES.includes(name))
    return usoppCard(name);
  if (SANJI_NAMES.includes(name))
    return sanjiCard(name);
  if (CHOPPER_NAMES.includes(name))
    return chopperCard(name);
  if (ROBIN_NAMES.includes(name))
    return robinCard(name);
  if (FRANKY_NAMES.includes(name))
    return frankyCard(name);
  if (BROOK_NAMES.includes(name))
    return brookCard(name);
  if (JINBE_NAMES.includes(name))
    return jinbeCard(name);
  if (ACE_NAMES.includes(name))
    return aceCard(name);
  if (SABO_NAMES.includes(name))
    return saboCard(name);
  if (LAW_NAMES.includes(name))
    return lawCard(name);
  if (KIDOP_NAMES.includes(name))
    return kidopCard(name);
  if (HANCOCK_NAMES.includes(name))
    return hancockCard(name);
  if (YUKARI_TAKEBA_NAMES.includes(name))
    return yukariTakebaCard(name);
  if (JUNPEI_IORI_NAMES.includes(name))
    return junpeiIoriCard(name);
  if (FUUKA_YAMAGISHI_NAMES.includes(name))
    return fuukaYamagishiCard(name);
  if (MITSURU_KIRIJO_NAMES.includes(name))
    return mitsuruKirijoCard(name);
  if (AKIHIKO_SANADA_NAMES.includes(name))
    return akihikoSanadaCard(name);
  if (SHINJIRO_ARAGAKI_NAMES.includes(name))
    return shinjiroAragakiCard(name);
  if (AIGIS_NAMES.includes(name))
    return aigisCard(name);
  if (KEN_AMADA_NAMES.includes(name))
    return kenAmadaCard(name);
  if (KOROMARU_NAMES.includes(name))
    return koromaruCard(name);
  if (SUNSUN_NAMES.includes(name))
    return sunsunCard(name);
  if (VIVI_NAMES.includes(name))
    return viviCard(name);
  if (REBECCA_NAMES.includes(name))
    return rebeccaCard(name);
  if (SHIRAHOSHI_NAMES.includes(name))
    return shirahoshiCard(name);
  if (YAMATO_NAMES.includes(name))
    return yamatoCard(name);
  if (MOMONOSUKE_NAMES.includes(name))
    return momonosukeCard(name);
  if (ODEN_NAMES.includes(name))
    return odenCard(name);
  if (KINEMON_NAMES.includes(name))
    return kinemonCard(name);
  if (DENJIRO_NAMES.includes(name))
    return denjiroCard(name);
  if (CARROT_NAMES.includes(name))
    return carrotCard(name);
  if (PEDRO_NAMES.includes(name))
    return pedroCard(name);
  if (PUDDING_NAMES.includes(name))
    return puddingCard(name);
  if (KATAKURI_NAMES.includes(name))
    return katakuriCard(name);
  if (RAYLEIGH_NAMES.includes(name))
    return rayleighCard(name);
  if (SHAKKY_NAMES.includes(name))
    return shakkyCard(name);
  if (CAMIE_NAMES.includes(name))
    return camieCard(name);
  if (HACHIOP_NAMES.includes(name))
    return hachiopCard(name);
  if (COBY_NAMES.includes(name))
    return cobyCard(name);
  if (HELMEPPO_NAMES.includes(name))
    return helmeppoCard(name);
  if (GARP_NAMES.includes(name))
    return garpCard(name);
  if (SENGOKU_NAMES.includes(name))
    return sengokuCard(name);
  if (TSURUOP_NAMES.includes(name))
    return tsuruopCard(name);
  if (SMOKER_NAMES.includes(name))
    return smokerCard(name);
  if (TASHIGI_NAMES.includes(name))
    return tashigiCard(name);
  if (HINA_NAMES.includes(name))
    return hinaCard(name);
  if (DRAKE_NAMES.includes(name))
    return drakeCard(name);
  if (HAWKINS_NAMES.includes(name))
    return hawkinsCard(name);
  if (APOO_NAMES.includes(name))
    return apooCard(name);
  if (BONNEY_NAMES.includes(name))
    return bonneyCard(name);
  if (UROUGE_NAMES.includes(name))
    return urougeCard(name);
  if (CAPONE_NAMES.includes(name))
    return caponeCard(name);
  if (KILLER_NAMES.includes(name))
    return killerCard(name);
  if (BARTOLOMEO_NAMES.includes(name))
    return bartolomeoCard(name);
  if (CAVENDISH_NAMES.includes(name))
    return cavendishCard(name);
  if (BELLAMY_NAMES.includes(name))
    return bellamyCard(name);
  if (CORAZON_NAMES.includes(name))
    return corazonCard(name);
  if (CROCODILE_NAMES.includes(name))
    return crocodileCard(name);
  if (DOFLAMINGO_NAMES.includes(name))
    return doflamingoCard(name);
  if (MIHAWK_NAMES.includes(name))
    return mihawkCard(name);
  if (KUMA_NAMES.includes(name))
    return kumaCard(name);
  if (MORIA_NAMES.includes(name))
    return moriaCard(name);
  if (PERONA_NAMES.includes(name))
    return peronaCard(name);
  if (BUGGY_NAMES.includes(name))
    return buggyCard(name);
  if (ALVIDA_NAMES.includes(name))
    return alvidaCard(name);
  if (ARLONG_NAMES.includes(name))
    return arlongCard(name);
  if (KUROOP_NAMES.includes(name))
    return kuroopCard(name);
  if (KRIEG_NAMES.includes(name))
    return kriegCard(name);
  if (GINOP_NAMES.includes(name))
    return ginopCard(name);
  if (ZEFF_NAMES.includes(name))
    return zeffCard(name);
  if (ENEL_NAMES.includes(name))
    return enelCard(name);
  if (WIPER_NAMES.includes(name))
    return wiperCard(name);
  if (LUCCI_NAMES.includes(name))
    return lucciCard(name);
  if (KAKU_NAMES.includes(name))
    return kakuCard(name);
  if (KALIFA_NAMES.includes(name))
    return kalifaCard(name);
  if (BRUNO_NAMES.includes(name))
    return brunoCard(name);
  if (SPANDAM_NAMES.includes(name))
    return spandamCard(name);
  if (MAGELLAN_NAMES.includes(name))
    return magellanCard(name);
  if (HANNYABAL_NAMES.includes(name))
    return hannyabalCard(name);
  if (BONKURE_NAMES.includes(name))
    return bonkureCard(name);
  if (IVANKOV_NAMES.includes(name))
    return ivankovCard(name);
  if (INAZUMA_NAMES.includes(name))
    return inazumaCard(name);
  if (DAZ_NAMES.includes(name))
    return dazCard(name);
  if (TEACH_NAMES.includes(name))
    return teachCard(name);
  if (BURGESS_NAMES.includes(name))
    return burgessCard(name);
  if (SHIRYU_NAMES.includes(name))
    return shiryuCard(name);
  if (LAFITTE_NAMES.includes(name))
    return lafitteCard(name);
  if (WHITEBEARD_NAMES.includes(name))
    return whitebeardCard(name);
  if (MARCO_NAMES.includes(name))
    return marcoCard(name);
  if (JOZU_NAMES.includes(name))
    return jozuCard(name);
  if (VISTA_NAMES.includes(name))
    return vistaCard(name);
  if (SHANKS_NAMES.includes(name))
    return shanksCard(name);
  if (BECKMAN_NAMES.includes(name))
    return beckmanCard(name);
  if (YASOPP_NAMES.includes(name))
    return yasoppCard(name);
  if (KAIDO_NAMES.includes(name))
    return kaidoCard(name);
  if (PICA_NAMES.includes(name))
    return picaCard(name);
  if (BIGMOM_NAMES.includes(name))
    return bigmomCard(name);
  if (OPKING_NAMES.includes(name))
    return opkingCard(name);
  if (OPQUEEN_NAMES.includes(name))
    return opqueenCard(name);
  if (OPJACK_NAMES.includes(name))
    return opjackCard(name);
  if (SMOOTHIE_NAMES.includes(name))
    return smoothieCard(name);
  if (CRACKER_NAMES.includes(name))
    return crackerCard(name);
  if (PEROSPERO_NAMES.includes(name))
    return perosperoCard(name);
  if (SAKAZUKI_NAMES.includes(name))
    return sakazukiCard(name);
  if (KUZAN_NAMES.includes(name))
    return kuzanCard(name);
  if (KIZARU_NAMES.includes(name))
    return kizaruCard(name);
  if (GAIMON_NAMES.includes(name))
    return gaimonCard(name);
  if (SHIMARIN_NAMES.includes(name))
    return shimarinCard(name);
  if (KAMOSHIDA_NAMES.includes(name))
    return kamoshidaCard(name);
  if (KAMOSHIDAMAN_NAMES.includes(name))
    return kamoshidamanCard(name);
  if (YALDABAOTH_NAMES.includes(name))
    return yaldabaothCard(name);
  if (NYXCORE_NAMES.includes(name))
    return nyxcoreCard(name);
  if (HEAVYPOKEY_NAMES.includes(name))
    return heavypokeyCard(name);
  if (ELESA_NAMES.includes(name))
    return elesaCard(name);
  if (RIKYU_NAMES.includes(name))
    return rikyuCard(name);
  if (MYAKUMYAKU_NAMES.includes(name))
    return myakumyakuCard(name);
  if (ATLUSCU_NAMES.includes(name))
    return atluscuchulainnCard(name);
  if (SKYLA_NAMES.includes(name))
    return skylaCard(name);
  if (EN_NAMES.includes(name))
    return enCard(name);
  if (CSMDENJI_NAMES.includes(name))
    return csmDenjiCard(name);
  if (CSMPOCHITA_NAMES.includes(name))
    return csmPochitaCard(name);
  if (CSMMAKIMA_NAMES.includes(name))
    return csmMakimaCard(name);
  if (CSMAKI_NAMES.includes(name))
    return csmAkiCard(name);
  if (CSMPOWER_NAMES.includes(name))
    return csmPowerCard(name);
  if (CSMHIMENO_NAMES.includes(name))
    return csmHimenoCard(name);
  if (CSMKOBENI_NAMES.includes(name))
    return csmKobeniCard(name);
  if (CSMKISHIBE_NAMES.includes(name))
    return csmKishibeCard(name);
  if (CSMREZE_NAMES.includes(name))
    return csmRezeCard(name);
  if (CSMASA_NAMES.includes(name))
    return csmAsaCard(name);
  if (CSMKUROSE_NAMES.includes(name))
    return csmKuroseCard(name);
  if (CSMTENDO_NAMES.includes(name))
    return csmTendoCard(name);
  if (CSMMADOKA_NAMES.includes(name))
    return csmMadokaCard(name);
  if (CSMFUSHI_NAMES.includes(name))
    return csmFushiCard(name);
  if (CSMFUMIKO_NAMES.includes(name))
    return csmFumikoCard(name);
  if (CSMFAMINE_NAMES.includes(name))
    return csmFamineCard(name);
  if (CSMDEATH_NAMES.includes(name))
    return csmDeathCard(name);
  if (CSMFIRE_NAMES.includes(name))
    return csmFireCard(name);
  if (CSMFALLING_NAMES.includes(name))
    return csmFallingCard(name);
  if (CSMDARKNESS_NAMES.includes(name))
    return csmDarknessCard(name);
  if (CSMETERNITY_NAMES.includes(name))
    return csmEternityCard(name);
  if (CSMGUN_NAMES.includes(name))
    return csmGunCard(name);
  if (CSMHELL_NAMES.includes(name))
    return csmHellCard(name);
  if (CSMPUNISHMENT_NAMES.includes(name))
    return csmPunishmentCard(name);
  if (CSMCURSE_NAMES.includes(name))
    return csmCurseCard(name);
  if (CSMFUTURE_NAMES.includes(name))
    return csmFutureCard(name);
  if (CSMGHOST_NAMES.includes(name))
    return csmGhostCard(name);
  if (CSMFOX_NAMES.includes(name))
    return csmFoxCard(name);
  if (CSMSANTA_NAMES.includes(name))
    return csmSantaCard(name);
  if (CSMTANAKA_NAMES.includes(name))
    return csmTanakaCard(name);
  if (P5IWAI_NAMES.includes(name))
    return p5IwaiCard(name);
  if (P5CHIHAYA_NAMES.includes(name))
    return p5ChihayaCard(name);
  if (P5HIFUMI_NAMES.includes(name))
    return p5HifumiCard(name);
  if (P5SHINYA_NAMES.includes(name))
    return p5ShinyaCard(name);
  if (P5YOSHIDA_NAMES.includes(name))
    return p5YoshidaCard(name);
  if (P5MADARAME_NAMES.includes(name))
    return p5MadarameCard(name);
  if (P5KANESHIRO_NAMES.includes(name))
    return p5KaneshiroCard(name);
  if (P5OKUMURA_NAMES.includes(name))
    return p5OkumuraCard(name);
  if (P5SHIDO_NAMES.includes(name))
    return p5ShidoCard(name);
  if (P5PALACEKAMOSHIDA_NAMES.includes(name))
    return p5PalaceKamoshidaCard(name);
  if (P5HENCHMAN_NAMES.includes(name))
    return p5HenchmanCard(name);
  if (P5SHADOWSAE_NAMES.includes(name))
    return p5ShadowSaeCard(name);
  if (P5SHADOWAKECHI_NAMES.includes(name))
    return p5ShadowAkechiCard(name);
  if (SDSMELIODAS_NAMES.includes(name))
    return sdsMeliodasCard(name);
  if (SDSELIZABETH_NAMES.includes(name))
    return sdsElizabethCard(name);
  if (SDSHAWK_NAMES.includes(name))
    return sdsHawkCard(name);
  if (SDSDIANE_NAMES.includes(name))
    return sdsDianeCard(name);
  if (SDSBAN_NAMES.includes(name))
    return sdsBanCard(name);
  if (SDSKING_NAMES.includes(name))
    return sdsKingCard(name);
  if (SDSGOWTHER_NAMES.includes(name))
    return sdsGowtherCard(name);
  if (SDSMERLIN_NAMES.includes(name))
    return sdsMerlinCard(name);
  if (SDSESCANOR_NAMES.includes(name))
    return sdsEscanorCard(name);
  if (SDSELAINE_NAMES.includes(name))
    return sdsElaineCard(name);
  if (SDSZELDRIS_NAMES.includes(name))
    return sdsZeldrisCard(name);
  if (SDSESTAROSSA_NAMES.includes(name))
    return sdsEstarossaCard(name);
  if (SDSDERIERI_NAMES.includes(name))
    return sdsDerieriCard(name);
  if (SDSMONSPEET_NAMES.includes(name))
    return sdsMonspeetCard(name);
  if (SDSGALAND_NAMES.includes(name))
    return sdsGalandCard(name);
  if (SDSMELASCULA_NAMES.includes(name))
    return sdsMelasculaCard(name);
  if (SDSGLOXINIA_NAMES.includes(name))
    return sdsGloxiniaCard(name);
  if (SDSDROLE_NAMES.includes(name))
    return sdsDroleCard(name);
  if (SDSCHANDLER_NAMES.includes(name))
    return sdsChandlerCard(name);
  if (SDSCUSACK_NAMES.includes(name))
    return sdsCusackCard(name);
  if (PEMIRAI_NAMES.includes(name))
    return peMiraiCard(name);
  if (PESAKI_NAMES.includes(name))
    return peSakiCard(name);
  if (PERUBEL_NAMES.includes(name))
    return peRubelCard(name);
  if (PENASSE_NAMES.includes(name))
    return peNasseCard(name);
  if (PEMUKAIDO_NAMES.includes(name))
    return peMukaidoCard(name);
  if (PEBARE_NAMES.includes(name))
    return peBareCard(name);
  if (PEURYU_NAMES.includes(name))
    return peUryuCard(name);
  if (PEMEIZA_NAMES.includes(name))
    return peMeizaCard(name);
  if (PESOKOTANI_NAMES.includes(name))
    return peSokotaniCard(name);
  if (PEBALTA_NAMES.includes(name))
    return peBaltaCard(name);
  if (PENAKAUMI_NAMES.includes(name))
    return peNakaumiCard(name);
  if (PEYAMADA_NAMES.includes(name))
    return peYamadaCard(name);
  if (PEYUITO_NAMES.includes(name))
    return peYuitoCard(name);
  if (PECHILDMIRAI_NAMES.includes(name))
    return peChildMiraiCard(name);
  if (PETEMARI_NAMES.includes(name))
    return peTemariCard(name);
  if (PEMINAMIKAWA_NAMES.includes(name))
    return peMinamikawaCard(name);
  if (PETONMA_NAMES.includes(name))
    return peTonmaCard(name);
  if (PEJINBO_NAMES.includes(name))
    return peJinboCard(name);
  if (PEYONEDA_NAMES.includes(name))
    return peYonedaCard(name);
  if (PEYAZERI_NAMES.includes(name))
    return peYazeriCard(name);
  if (OGHIKIGAYA_NAMES.includes(name))
    return ogHikigayaCard(name);
  if (OGYUKINOSHITA_NAMES.includes(name))
    return ogYukinoshitaCard(name);
  if (OGYUIGAHAMA_NAMES.includes(name))
    return ogYuigahamaCard(name);
  if (OGISSHIKI_NAMES.includes(name))
    return ogIsshikiCard(name);
  if (OGKOMACHI_NAMES.includes(name))
    return ogKomachiCard(name);
  if (OGHIRATSUKA_NAMES.includes(name))
    return ogHiratsukaCard(name);
  if (OGTOTSUKA_NAMES.includes(name))
    return ogTotsukaCard(name);
  if (OGHAYAMA_NAMES.includes(name))
    return ogHayamaCard(name);
  if (OGMIURA_NAMES.includes(name))
    return ogMiuraCard(name);
  if (OGEBINA_NAMES.includes(name))
    return ogEbinaCard(name);
  if (OGKAWASAKI_NAMES.includes(name))
    return ogKawasakiCard(name);
  if (OGZAIMOKUZA_NAMES.includes(name))
    return ogZaimokuzaCard(name);
  if (OGORIMOTO_NAMES.includes(name))
    return ogOrimotoCard(name);
  if (OGSHIROMEGURI_NAMES.includes(name))
    return ogShiromeguriCard(name);
  if (OGHARUNO_NAMES.includes(name))
    return ogHarunoCard(name);
  if (OGTSURUMI_NAMES.includes(name))
    return ogTsurumiCard(name);
  if (OGSAGAMI_NAMES.includes(name))
    return ogSagamiCard(name);
  if (OGTAISHI_NAMES.includes(name))
    return ogTaishiCard(name);
  if (OGTOBE_NAMES.includes(name))
    return ogTobeCard(name);
  if (OMTAKEO_NAMES.includes(name))
    return omTakeoCard(name);
  if (OMRINKO_NAMES.includes(name))
    return omRinkoCard(name);
  if (OMSUNAGAWA_NAMES.includes(name))
    return omSunagawaCard(name);
  if (OMAI_NAMES.includes(name))
    return omAiCard(name);
  if (OMYURIKO_NAMES.includes(name))
    return omYurikoCard(name);
  if (OMYUTAKA_NAMES.includes(name))
    return omYutakaCard(name);
  if (OMNANAKO_NAMES.includes(name))
    return omNanakoCard(name);
  if (OMORIE_NAMES.includes(name))
    return omOrieCard(name);
  if (OMYUKIKA_NAMES.includes(name))
    return omYukikaCard(name);
  if (OMODA_NAMES.includes(name))
    return omOdaCard(name);
  if (OMTANAKA_NAMES.includes(name))
    return omTanakaCard(name);
  if (OMKAGAMI_NAMES.includes(name))
    return omKagamiCard(name);
  if (OMRINKODAD_NAMES.includes(name))
    return omRinkoDadCard(name);
  if (OMRINKOMOM_NAMES.includes(name))
    return omRinkoMomCard(name);
  if (OMGRANDPA_NAMES.includes(name))
    return omGrandpaCard(name);
  if (OMGRANDMA_NAMES.includes(name))
    return omGrandmaCard(name);
  if (OMSUNAMOM_NAMES.includes(name))
    return omSunaMomCard(name);
  if (OMSUNADAD_NAMES.includes(name))
    return omSunaDadCard(name);
  if (HGKODAKA_NAMES.includes(name))
    return hgKodakaCard(name);
  if (HGYOZORA_NAMES.includes(name))
    return hgYozoraCard(name);
  if (HGSENA_NAMES.includes(name))
    return hgSenaCard(name);
  if (HGYUKIMURA_NAMES.includes(name))
    return hgYukimuraCard(name);
  if (HGRICA_NAMES.includes(name))
    return hgRicaCard(name);
  if (HGKOBATO_NAMES.includes(name))
    return hgKobatoCard(name);
  if (HGMARIA_NAMES.includes(name))
    return hgMariaCard(name);
  if (HGKATE_NAMES.includes(name))
    return hgKateCard(name);
  if (HGAOI_NAMES.includes(name))
    return hgAoiCard(name);
  if (HGHINA_NAMES.includes(name))
    return hgHinaCard(name);
  if (HGSTELLA_NAMES.includes(name))
    return hgStellaCard(name);
  if (HGTENMA_NAMES.includes(name))
    return hgTenmaCard(name);
  if (HGHAYATO_NAMES.includes(name))
    return hgHayatoCard(name);
  if (HGHASEGAMOM_NAMES.includes(name))
    return hgHasegaMomCard(name);
  if (HGBUTLER_NAMES.includes(name))
    return hgButlerCard(name);
  if (HGYOZOMOM_NAMES.includes(name))
    return hgYozoMomCard(name);
  if (HGSENAMOM_NAMES.includes(name))
    return hgSenaMomCard(name);
  if (HGSENABRO_NAMES.includes(name))
    return hgSenaBroCard(name);
  if (HGRICADAD_NAMES.includes(name))
    return hgRicaDadCard(name);
  if (HGYUKIMOM_NAMES.includes(name))
    return hgYukiMomCard(name);
  if (BBNARIYUKI_NAMES.includes(name))
    return bbNariyukiCard(name);
  if (BBFUMINO_NAMES.includes(name))
    return bbFuminoCard(name);
  if (BBRIZU_NAMES.includes(name))
    return bbRizuCard(name);
  if (BBURUKA_NAMES.includes(name))
    return bbUrukaCard(name);
  if (BBMAFUYU_NAMES.includes(name))
    return bbMafuyuCard(name);
  if (BBASUMI_NAMES.includes(name))
    return bbAsumiCard(name);
  if (BBAKARI_NAMES.includes(name))
    return bbAkariCard(name);
  if (BBSEKIJO_NAMES.includes(name))
    return bbSekijoCard(name);
  if (BBKAWASE_NAMES.includes(name))
    return bbKawaseCard(name);
  if (BBCHINAMI_NAMES.includes(name))
    return bbChinamiCard(name);
  if (BBMIZUKI_NAMES.includes(name))
    return bbMizukiCard(name);
  if (BBKAZUKI_NAMES.includes(name))
    return bbKazukiCard(name);
  if (BBHANAE_NAMES.includes(name))
    return bbHanaeCard(name);
  if (BBRIZUDAD_NAMES.includes(name))
    return bbRizuDadCard(name);
  if (BBRIZUMOM_NAMES.includes(name))
    return bbRizuMomCard(name);
  if (BBURUKAMOM_NAMES.includes(name))
    return bbUrukaMomCard(name);
  if (BBURUKADAD_NAMES.includes(name))
    return bbUrukaDadCard(name);
  if (BBMIHARU_NAMES.includes(name))
    return bbMiharuCard(name);
  if (BBMAFUYUMOM_NAMES.includes(name))
    return bbMafuyuMomCard(name);
  if (BBMAFUYUDAD_NAMES.includes(name))
    return bbMafuyuDadCard(name);
  if (YRKOGARASHI_NAMES.includes(name))
    return yrKogarashiCard(name);
  if (YRYUUNA_NAMES.includes(name))
    return yrYuunaCard(name);
  if (YRCHISAKI_NAMES.includes(name))
    return yrChisakiCard(name);
  if (YRSAGIRI_NAMES.includes(name))
    return yrSagiriCard(name);
  if (YRNONKO_NAMES.includes(name))
    return yrNonkoCard(name);
  if (YRYAYA_NAMES.includes(name))
    return yrYayaCard(name);
  if (YRCHITOSE_NAMES.includes(name))
    return yrChitoseCard(name);
  if (YROBORO_NAMES.includes(name))
    return yrOboroCard(name);
  if (YRHYODO_NAMES.includes(name))
    return yrHyodoCard(name);
  if (YRGEN_NAMES.includes(name))
    return yrGenCard(name);
  if (YRKARURA_NAMES.includes(name))
    return yrKaruraCard(name);
  if (YRHARUMU_NAMES.includes(name))
    return yrHarumuCard(name);
  if (YRMATORA_NAMES.includes(name))
    return yrMatoraCard(name);
  if (YRSHAKUHITO_NAMES.includes(name))
    return yrShakuhitoCard(name);
  if (YRYAYAMOM_NAMES.includes(name))
    return yrYayaMomCard(name);
  if (YRRYUZEN_NAMES.includes(name))
    return yrRyuzenCard(name);
  if (YRHIBARI_NAMES.includes(name))
    return yrHibariCard(name);
  if (YRYUNAGI_NAMES.includes(name))
    return yrYunagiCard(name);
  if (YRYUUNADAD_NAMES.includes(name))
    return yrYuunaDadCard(name);
  if (YRYUUNAMOM_NAMES.includes(name))
    return yrYuunaMomCard(name);
  if (KRTAMAMA_NAMES.includes(name))
    return krTamamaCard(name);
  if (KRKURURU_NAMES.includes(name))
    return krKururuCard(name);
  if (KRDORORO_NAMES.includes(name))
    return krDororoCard(name);
  if (KRFUYUKI_NAMES.includes(name))
    return krFuyukiCard(name);
  if (KRNATSUMI_NAMES.includes(name))
    return krNatsumiCard(name);
  if (KRAKI_NAMES.includes(name))
    return krAkiCard(name);
  const batch1011 = batch1011Card(name);
  if (batch1011)
    return batch1011;
  const batch12 = batch12Card(name);
  if (batch12)
    return batch12;
  const batch13 = batch13Card(name);
  if (batch13)
    return batch13;
  const batch14 = batch14Card(name);
  if (batch14)
    return batch14;
  const batch15 = batch15Card(name);
  if (batch15)
    return batch15;
  const batch16 = batch16Card(name);
  if (batch16)
    return batch16;
  const batch17 = batch17Card(name);
  if (batch17)
    return batch17;
  const batch18 = batch18Card(name);
  if (batch18)
    return batch18;
  const batch19 = batch19Card(name);
  if (batch19)
    return batch19;
  const batch20 = batch20Card(name);
  if (batch20)
    return batch20;
  const batch21 = batch21Card(name);
  if (batch21)
    return batch21;
  const batch22 = batch22Card(name);
  if (batch22)
    return batch22;
  const batch23 = batch23Card(name);
  if (batch23)
    return batch23;
  const batch24 = batch24Card(name);
  if (batch24)
    return batch24;
  const batch25 = batch25Card(name);
  if (batch25)
    return batch25;
  const batch26 = batch26Card(name);
  if (batch26)
    return batch26;
  const batch27 = batch27Card(name);
  if (batch27)
    return batch27;
  const batch28 = batch28Card(name);
  if (batch28)
    return batch28;
  const batch29 = batch29Card(name);
  if (batch29)
    return batch29;
  const batch30 = batch30Card(name);
  if (batch30)
    return batch30;
  const batch31 = batch31Card(name);
  if (batch31)
    return batch31;
  const batch32 = batch32Card(name);
  if (batch32)
    return batch32;
  const batch33 = batch33Card(name);
  if (batch33)
    return batch33;
  const batch34 = batch34Card(name);
  if (batch34)
    return batch34;
  const batch35 = batch35Card(name);
  if (batch35)
    return batch35;
  const batch36 = batch36Card(name);
  if (batch36)
    return batch36;
  const batch37 = batch37Card(name);
  if (batch37)
    return batch37;
  const batch38 = batch38Card(name);
  if (batch38)
    return batch38;
  const batch39 = batch39Card(name);
  if (batch39)
    return batch39;
  const batch40 = batch40Card(name);
  if (batch40)
    return batch40;
  const batch41 = batch41Card(name);
  if (batch41)
    return batch41;
  const batch42 = batch42Card(name);
  if (batch42)
    return batch42;
  const batch43 = batch43Card(name) ?? batch44Card(name) ?? batch45Card(name) ?? batch46Card(name) ?? batch47Card(name) ?? batch48Card(name) ?? batch49Card(name) ?? batch50Card(name) ?? batch51Card(name) ?? batch52Card(name) ?? batch53Card(name) ?? batch54Card(name) ?? batch55Card(name) ?? batch56Card(name) ?? batch57Card(name) ?? batch58Card(name) ?? batch59Card(name) ?? batch60Card(name) ?? batch61Card(name) ?? batch62Card(name) ?? batch63Card(name) ?? batch64Card(name) ?? batch65Card(name) ?? batch66Card(name) ?? batch67Card(name) ?? batch68Card(name) ?? batch69Card(name) ?? batch70Card(name) ?? batch71Card(name) ?? batch72Card(name) ?? batch73Card(name) ?? batch74Card(name) ?? batch75Card(name) ?? batch76Card(name) ?? batch77Card(name) ?? batch78Card(name) ?? batch79Card(name) ?? batch80Card(name) ?? batch81Card(name) ?? batch82Card(name) ?? batch83Card(name) ?? batch84Card(name) ?? batch85Card(name) ?? batch86Card(name) ?? batch87Card(name) ?? batch88Card(name) ?? batch89Card(name) ?? batch90Card(name) ?? batch91Card(name) ?? batch92Card(name) ?? batch93Card(name) ?? batch94Card(name) ?? batch95Card(name) ?? batch96Card(name) ?? batch97Card(name) ?? batch98Card(name) ?? batch99Card(name) ?? batch100Card(name) ?? batch101Card(name) ?? batch102Card(name) ?? batch103Card(name) ?? batch104Card(name) ?? batch105Card(name) ?? batch106Card(name) ?? batch107Card(name) ?? batch108Card(name) ?? batch109Card(name) ?? batch110Card(name) ?? batch111Card(name) ?? batch112Card(name) ?? batch113Card(name) ?? batch114Card(name) ?? batch115Card(name) ?? batch116Card(name) ?? batch117Card(name) ?? batch118Card(name) ?? batch119Card(name) ?? batch120Card(name) ?? batch121Card(name) ?? batch122Card(name) ?? batch123Card(name) ?? batch124Card(name) ?? batch125Card(name) ?? batch126Card(name) ?? batch127Card(name) ?? batch128Card(name) ?? batch129Card(name) ?? batch130Card(name) ?? batch131Card(name) ?? batch132Card(name) ?? batch133Card(name) ?? batch134Card(name) ?? batch135Card(name) ?? batch136Card(name) ?? batch137Card(name) ?? batch138Card(name) ?? batch139Card(name) ?? batch140Card(name) ?? batch141Card(name) ?? batch142Card(name) ?? batch143Card(name) ?? batch144Card(name) ?? batch145Card(name) ?? batch146Card(name) ?? batch147Card(name) ?? batch148Card(name) ?? batch149Card(name) ?? batch150Card(name) ?? batch151Card(name) ?? batch152Card(name) ?? batch153Card(name) ?? batch154Card(name) ?? batch155Card(name) ?? batch156Card(name) ?? batch157Card(name) ?? batch158Card(name) ?? batch159Card(name) ?? batch160Card(name) ?? batch161Card(name) ?? batch162Card(name) ?? batch163Card(name) ?? batch164Card(name) ?? batch165Card(name) ?? batch166Card(name) ?? batch167Card(name) ?? batch168Card(name) ?? batch169Card(name) ?? batch170Card(name);
  if (batch43)
    return batch43;
  const recentFixed = ["ガラルのマスタード", "Mustard"].includes(String(rawName).trim()) ? null : recentFixedCard(name); // nda-heroaca-99-v1
  if (recentFixed)
    return recentFixed;
  if (VERGO_NAMES.includes(name))
    return vergoCard(name);
  if (FUJITORA_NAMES.includes(name))
    return fujitoraCard(name);
  if (SENKU_NAMES.includes(name))
    return senkuCard(name);
  if (TAIJU_NAMES.includes(name))
    return taijuCard(name);
  if (YUZURIHA_NAMES.includes(name))
    return yuzurihaCard(name);
  if (KOHAKU_NAMES.includes(name))
    return kohakuCard(name);
  if (CHROME_NAMES.includes(name))
    return chromeCard(name);
  if (GENDC_NAMES.includes(name))
    return gendcCard(name);
  if (RYUSUI_NAMES.includes(name))
    return ryusuiCard(name);
  if (TSUKASA_NAMES.includes(name))
    return tsukasaCard(name);
  if (RIMURU_NAMES.includes(name))
    return rimuruCard(name);
  if (MILIM_NAMES.includes(name))
    return milimCard(name);
  if (SHUNA_NAMES.includes(name))
    return shunaCard(name);
  if (SHION_NAMES.includes(name))
    return shionCard(name);
  if (BENIMARU_NAMES.includes(name))
    return benimaruCard(name);
  if (SOUEI_NAMES.includes(name))
    return soueiCard(name);
  if (HAKUROU_NAMES.includes(name))
    return hakurouCard(name);
  if (RANGA_NAMES.includes(name))
    return rangaCard(name);
  if (GOBUTA_NAMES.includes(name))
    return gobutaCard(name);
  if (VELDORA_NAMES.includes(name))
    return veldoraCard(name);
  if (KAZUMA_NAMES.includes(name))
    return kazumaCard(name);
  if (AQUA_NAMES.includes(name))
    return aquaCard(name);
  if (MEGUMIN_NAMES.includes(name))
    return meguminCard(name);
  if (DARKNESSKS_NAMES.includes(name))
    return darknessksCard(name);
  if (WIZ_NAMES.includes(name))
    return wizCard(name);
  if (YUNYUN_NAMES.includes(name))
    return yunyunCard(name);
  if (ERISKS_NAMES.includes(name))
    return erisksCard(name);
  if (VANIR_NAMES.includes(name))
    return vanirCard(name);
  if (SUBARU_NAMES.includes(name))
    return subaruCard(name);
  if (EMILIA_NAMES.includes(name))
    return emiliaCard(name);
  if (REM_NAMES.includes(name))
    return remCard(name);
  if (RAM_NAMES.includes(name))
    return ramCard(name);
  if (BEATRICE_NAMES.includes(name))
    return beatriceCard(name);
  if (ROSWAAL_NAMES.includes(name))
    return roswaalCard(name);
  if (PUCK_NAMES.includes(name))
    return puckCard(name);
  if (ECHIDNA_NAMES.includes(name))
    return echidnaCard(name);
  if (REINHART_NAMES.includes(name))
    return reinhartCard(name);
  if (FELT_NAMES.includes(name))
    return feltCard(name);
  if (ENDO_NAMES.includes(name))
    return endoCard(name);
  if (GOENJI_NAMES.includes(name))
    return goenjiCard(name);
  if (KIDO_NAMES.includes(name))
    return kidoCard(name);
  if (KAZEMARU_NAMES.includes(name))
    return kazemaruCard(name);
  if (SOMEOKA_NAMES.includes(name))
    return someokaCard(name);
  if (KABEYAMA_NAMES.includes(name))
    return kabeyamaCard(name);
  if (KURIMATSU_NAMES.includes(name))
    return kurimatsuCard(name);
  if (HANDA_NAMES.includes(name))
    return handaCard(name);
  if (SHORINJI_NAMES.includes(name))
    return shorinjiCard(name);
  if (DOMON_NAMES.includes(name))
    return domonCard(name);
  if (ICHINOSE_NAMES.includes(name))
    return ichinoseCard(name);
  if (MEGANE_NAMES.includes(name))
    return meganeCard(name);
  if (FUBUKIIE_NAMES.includes(name))
    return fubukiieCard(name);
  if (ATSUYA_NAMES.includes(name))
    return atsuyaCard(name);
  if (HIROTO_NAMES.includes(name))
    return hirotoCard(name);
  if (MIDORIKAWA_NAMES.includes(name))
    return midorikawaCard(name);
  if (BURN_NAMES.includes(name))
    return burnCard(name);
  if (GAZELLE_NAMES.includes(name))
    return gazelleCard(name);
  if (TORAMARU_NAMES.includes(name))
    return toramaruCard(name);
  if (TOBITAKA_NAMES.includes(name))
    return tobitakaCard(name);
  if (SAKUMA_NAMES.includes(name))
    return sakumaCard(name);
  if (GENDA_NAMES.includes(name))
    return gendaCard(name);
  if (FUDO_NAMES.includes(name))
    return fudoCard(name);
  if (APHRODI_NAMES.includes(name))
    return aphrodiCard(name);
  if (TSUNAMIIE_NAMES.includes(name))
    return tsunamiieCard(name);
  if (TACHIMUKAI_NAMES.includes(name))
    return tachimukaiCard(name);
  if (DESARM_NAMES.includes(name))
    return desarmCard(name);
  if (KAGEYAMA_NAMES.includes(name))
    return kageyamaCard(name);
  if (DAISUKE_NAMES.includes(name))
    return daisukeCard(name);
  if (TENMA_NAMES.includes(name))
    return tenmaCard(name);
  if (SHINDO_NAMES.includes(name))
    return shindoCard(name);
  if (TSURUGI_NAMES.includes(name))
    return tsurugiCard(name);
  if (NISHIZONO_NAMES.includes(name))
    return nishizonoCard(name);
  if (KURAMA_NAMES.includes(name))
    return kuramaCard(name);
  if (HAMANO_NAMES.includes(name))
    return hamanoCard(name);
  if (KARIYA_NAMES.includes(name))
    return kariyaCard(name);
  if (SANGOKU_NAMES.includes(name))
    return sangokuCard(name);
  if (KIRINO_NAMES.includes(name))
    return kirinoCard(name);
  if (FEI_NAMES.includes(name))
    return feiCard(name);
  if (HAKURYU_NAMES.includes(name))
    return hakuryuCard(name);
  if (AMEMIYA_NAMES.includes(name))
    return amemiyaCard(name);
  if (IBUKI_NAMES.includes(name))
    return ibukiCard(name);
  if (NANOBANA_NAMES.includes(name))
    return nanobanaCard(name);
  if (MATATAGI_NAMES.includes(name))
    return matatagiCard(name);
  if (MANABE_NAMES.includes(name))
    return manabeCard(name);
  if (TETSUKADO_NAMES.includes(name))
    return tetsukadoCard(name);
  if (MINAHO_NAMES.includes(name))
    return minahoCard(name);
  if (YUKIMURA_NAMES.includes(name))
    return yukimuraCard(name);
  if (KUSAKA_NAMES.includes(name))
    return kusakaCard(name);
  if (BAN_NAMES.includes(name))
    return banCard(name);
  if (AMILBX_NAMES.includes(name))
    return amilbxCard(name);
  if (KAZUYALBX_NAMES.includes(name))
    return kazuyalbxCard(name);
  if (RANLBX_NAMES.includes(name))
    return ranlbxCard(name);
  if (SENDO_NAMES.includes(name))
    return sendoCard(name);
  if (GOUDA_NAMES.includes(name))
    return goudaCard(name);
  if (ZAIZEN_NAMES.includes(name))
    return zaizenCard(name);
  if (HIRO_NAMES.includes(name))
    return hiroCard(name);
  if (JESSICA_NAMES.includes(name))
    return jessicaCard(name);
  if (ASUKALBX_NAMES.includes(name))
    return asukalbxCard(name);
  if (KAIDOJIN_NAMES.includes(name))
    return kaidojinCard(name);
  if (YAGAMI_NAMES.includes(name))
    return yagamiCard(name);
  if (JUNICHIRO_NAMES.includes(name))
    return junichiroCard(name);
  if (ACHILLES_NAMES.includes(name))
    return achillesCard(name);
  if (ODINLBX_NAMES.includes(name))
    return odinlbxCard(name);
  if (PANDORA_NAMES.includes(name))
    return pandoraCard(name);
  if (ELYSION_NAMES.includes(name))
    return elysionCard(name);
  if (MINERVA_NAMES.includes(name))
    return minervaCard(name);
  if (JEANNED_NAMES.includes(name))
    return jeannedCard(name);
  if (TRITON_NAMES.includes(name))
    return tritonCard(name);
  if (PERSEUS_NAMES.includes(name))
    return perseusCard(name);
  if (ICARUS_NAMES.includes(name))
    return icarusCard(name);
  if (LUCIFERLBX_NAMES.includes(name))
    return luciferlbxCard(name);
  if (EMPERORLBX_NAMES.includes(name))
    return emperorlbxCard(name);
  if (ZENON_NAMES.includes(name))
    return zenonCard(name);
  if (KOMASAN_NAMES.includes(name))
    return komasanCard(name);
  if (KOMAJIRO_NAMES.includes(name))
    return komajiroCard(name);
  if (USAPYON_NAMES.includes(name))
    return usapyonCard(name);
  if (MERAMELION_NAMES.includes(name))
    return meramelionCard(name);
  if (OROCHIYW_NAMES.includes(name))
    return orochiywCard(name);
  if (KYUBI_NAMES.includes(name))
    return kyubiCard(name);
  if (FUBUKIHIME_NAMES.includes(name))
    return fubukihimeCard(name);
  if (NAMAHAGE_NAMES.includes(name))
    return namahageCard(name);
  if (TSUCHIGUMO_NAMES.includes(name))
    return tsuchigumoCard(name);
  if (SHUTENDOJI_NAMES.includes(name))
    return shutendojiCard(name);
  if (BAKUROBAA_NAMES.includes(name))
    return bakurobaaCard(name);
  if (HIKIKOUMORI_NAMES.includes(name))
    return hikikoumoriCard(name);
  if (ROKUROKUBI_NAMES.includes(name))
    return rokurokubiCard(name);
  if (KARAKASA_NAMES.includes(name))
    return karakasaCard(name);
  if (HITOTSUME_NAMES.includes(name))
    return hitotsumeCard(name);
  if (TOHOHOGISU_NAMES.includes(name))
    return tohohogisuCard(name);
  if (WAKAMEKUN_NAMES.includes(name))
    return wakamekunCard(name);
  if (KONBUSAN_NAMES.includes(name))
    return konbusanCard(name);
  if (MEKABUCHAN_NAMES.includes(name))
    return mekabuchanCard(name);
  if (HIMOJII_NAMES.includes(name))
    return himojiiCard(name);
  if (MUDAZUKAI_NAMES.includes(name))
    return mudazukaiCard(name);
  if (GURERURIN_NAMES.includes(name))
    return gurerurinCard(name);
  if (NOGAPPA_NAMES.includes(name))
    return nogappaCard(name);
  if (ATSUGARURU_NAMES.includes(name))
    return atsugaruruCard(name);
  if (SAMUGARI_NAMES.includes(name))
    return samugariCard(name);
  if (GABUNYAN_NAMES.includes(name))
    return gabunyanCard(name);
  if (ROBONYAN_NAMES.includes(name))
    return robonyanCard(name);
  if (BUSHINYAN_NAMES.includes(name))
    return bushinyanCard(name);
  if (SHISHIKOMA_NAMES.includes(name))
    return shishikomaCard(name);
  if (HANAKOSAN_NAMES.includes(name))
    return hanakosanCard(name);
  if (ENMA_NAMES.includes(name))
    return enmaCard(name);
  if (NURARIHYON_NAMES.includes(name))
    return nurarihyonCard(name);
  if (KABUKIROID_NAMES.includes(name))
    return kabukiroidCard(name);
  if (DARKNYAN_NAMES.includes(name))
    return darknyanCard(name);
  if (GOLDNYAN_NAMES.includes(name))
    return goldnyanCard(name);
  if (SAPPHIRNYAN_NAMES.includes(name))
    return sapphirnyanCard(name);
  if (RUBINYAN_NAMES.includes(name))
    return rubinyanCard(name);
  if (EMERALDNYAN_NAMES.includes(name))
    return emeraldnyanCard(name);
  if (TOPANYAN_NAMES.includes(name))
    return topanyanCard(name);
  if (DIAMONDNYAN_NAMES.includes(name))
    return diamondnyanCard(name);
  if (KEITA_NAMES.includes(name))
    return keitaCard(name);
  if (INAHO_NAMES.includes(name))
    return inahoCard(name);
  if (FUMICHAN_NAMES.includes(name))
    return fumichanCard(name);
  if (KUMAYW_NAMES.includes(name))
    return kumaywCard(name);
  if (KANCHI_NAMES.includes(name))
    return kanchiCard(name);
  if (MERAMERA_NAMES.includes(name))
    return merameraCard(name);
  if (POKAPOKA_NAMES.includes(name))
    return pokapokaCard(name);
  if (IRAIRA_NAMES.includes(name))
    return irairaCard(name);
  if (GAMAN_NAMES.includes(name))
    return gamanCard(name);
  if (KANPOKU_NAMES.includes(name))
    return kanpokuCard(name);
  if (KANON_NAMES.includes(name))
    return kanonCard(name);
  if (GOHAN_NAMES.includes(name))
    return gohanCard(name);
  if (GOTEN_NAMES.includes(name))
    return gotenCard(name);
  if (TRUNKS_NAMES.includes(name))
    return trunksCard(name);
  if (VEGETA_NAMES.includes(name))
    return vegetaCard(name);
  if (PICCOLO_NAMES.includes(name))
    return piccoloCard(name);
  if (KRILLIN_NAMES.includes(name))
    return krillinCard(name);
  if (YAMCHA_NAMES.includes(name))
    return yamchaCard(name);
  if (TENSHINHAN_NAMES.includes(name))
    return tenshinhanCard(name);
  if (CHIAOTZU_NAMES.includes(name))
    return chiaotzuCard(name);
  if (BULMA_NAMES.includes(name))
    return bulmaCard(name);
  if (CHICHI_NAMES.includes(name))
    return chichiCard(name);
  if (ROSHI_NAMES.includes(name))
    return roshiCard(name);
  if (LUNCH_NAMES.includes(name))
    return lunchCard(name);
  if (OOLONG_NAMES.includes(name))
    return oolongCard(name);
  if (PUAR_NAMES.includes(name))
    return puarCard(name);
  if (GYUMAO_NAMES.includes(name))
    return gyumaoCard(name);
  if (VIDEL_NAMES.includes(name))
    return videlCard(name);
  if (PAN_NAMES.includes(name))
    return panCard(name);
  if (BRA_NAMES.includes(name))
    return braCard(name);
  if (UUB_NAMES.includes(name))
    return uubCard(name);
  if (SATAN_NAMES.includes(name))
    return satanCard(name);
  if (BUU_NAMES.includes(name))
    return buuCard(name);
  if (DENDE_NAMES.includes(name))
    return dendeCard(name);
  if (POPO_NAMES.includes(name))
    return popoCard(name);
  if (KARIN_NAMES.includes(name))
    return karinCard(name);
  if (KAMI_NAMES.includes(name))
    return kamiCard(name);
  if (ENMADB_NAMES.includes(name))
    return enmadbCard(name);
  if (KAIOU_NAMES.includes(name))
    return kaiouCard(name);
  if (ROUKAIOU_NAMES.includes(name))
    return roukaiouCard(name);
  if (KAIOSHIN_NAMES.includes(name))
    return kaioshinCard(name);
  if (VEGETTO_NAMES.includes(name))
    return vegettoCard(name);
  if (GOGETA_NAMES.includes(name))
    return gogetaCard(name);
  if (GOTENKS_NAMES.includes(name))
    return gotenksCard(name);
  if (BROLY_NAMES.includes(name))
    return brolyCard(name);
  if (PARAGUS_NAMES.includes(name))
    return paragusCard(name);
  if (COOLER_NAMES.includes(name))
    return coolerCard(name);
  if (TURLES_NAMES.includes(name))
    return turlesCard(name);
  if (SLUGDB_NAMES.includes(name))
    return slugdbCard(name);
  if (JANEMBA_NAMES.includes(name))
    return janembaCard(name);
  if (BOJACK_NAMES.includes(name))
    return bojackCard(name);
  if (ANDROID8_NAMES.includes(name))
    return android8Card(name);
  if (ANDROID16_NAMES.includes(name))
    return android16Card(name);
  if (ANDROID17_NAMES.includes(name))
    return android17Card(name);
  if (ANDROID18_NAMES.includes(name))
    return android18Card(name);
  if (ANDROID19_NAMES.includes(name))
    return android19Card(name);
  if (GERO_NAMES.includes(name))
    return geroCard(name);
  if (ANDROID21_NAMES.includes(name))
    return android21Card(name);
  if (CELL_NAMES.includes(name))
    return cellCard(name);
  if (PILAF_NAMES.includes(name))
    return pilafCard(name);
  if (SHU_NAMES.includes(name))
    return shuCard(name);
  if (MAIDB_NAMES.includes(name))
    return maidbCard(name);
  if (TAOPAIPAI_NAMES.includes(name))
    return taopaipaiCard(name);
  if (TSURUSENNIN_NAMES.includes(name))
    return tsurusenninCard(name);
  if (BLACKDB_NAMES.includes(name))
    return blackdbCard(name);
  if (REDDB_NAMES.includes(name))
    return reddbCard(name);
  if (BLUEDB_NAMES.includes(name))
    return bluedbCard(name);
  if (MURASAKI_NAMES.includes(name))
    return murasakiCard(name);
  if (METALLIC_NAMES.includes(name))
    return metallicCard(name);
  if (RADITZ_NAMES.includes(name))
    return raditzCard(name);
  if (NAPPA_NAMES.includes(name))
    return nappaCard(name);
  if (ZARBON_NAMES.includes(name))
    return zarbonCard(name);
  if (DODORIA_NAMES.includes(name))
    return dodoriaCard(name);
  if (GINYU_NAMES.includes(name))
    return ginyuCard(name);
  if (RECOOME_NAMES.includes(name))
    return recoomeCard(name);
  if (BURTER_NAMES.includes(name))
    return burterCard(name);
  if (JEICE_NAMES.includes(name))
    return jeiceCard(name);
  if (GULDO_NAMES.includes(name))
    return guldoCard(name);
  if (CUI_NAMES.includes(name))
    return cuiCard(name);
  if (COLDDB_NAMES.includes(name))
    return colddbCard(name);
  if (FREEZA_NAMES.includes(name))
    return freezaCard(name);
  if (BARDOCK_NAMES.includes(name))
    return bardockCard(name);
  if (GINE_NAMES.includes(name))
    return gineCard(name);
  if (SERIPA_NAMES.includes(name))
    return seripaCard(name);
  if (TOMA_NAMES.includes(name))
    return tomaCard(name);
  if (BEERUS_NAMES.includes(name))
    return beerusCard(name);
  if (WHIS_NAMES.includes(name))
    return whisCard(name);
  if (CHAMPA_NAMES.includes(name))
    return champaCard(name);
  if (VADOS_NAMES.includes(name))
    return vadosCard(name);
  if (ZENO_NAMES.includes(name))
    return zenoCard(name);
  if (DAISHINKAN_NAMES.includes(name))
    return daishinkanCard(name);
  if (HIT_NAMES.includes(name))
    return hitCard(name);
  if (CABBA_NAMES.includes(name))
    return cabbaCard(name);
  if (CAULIFLA_NAMES.includes(name))
    return cauliflaCard(name);
  if (KALE_NAMES.includes(name))
    return kaleCard(name);
  if (FROST_NAMES.includes(name))
    return frostCard(name);
  if (BOTAMO_NAMES.includes(name))
    return botamoCard(name);
  if (MAGETTA_NAMES.includes(name))
    return magettaCard(name);
  if (JIREN_NAMES.includes(name))
    return jirenCard(name);
  if (TOPPO_NAMES.includes(name))
    return toppoCard(name);
  if (DYSPO_NAMES.includes(name))
    return dyspoCard(name);
  if (GOWASU_NAMES.includes(name))
    return gowasuCard(name);
  if (ZAMASU_NAMES.includes(name))
    return zamasuCard(name);
  if (GOKUBLACK_NAMES.includes(name))
    return gokublackCard(name);
  if (FUSEDZAMASU_NAMES.includes(name))
    return fusedzamasuCard(name);
  if (MORO_NAMES.includes(name))
    return moroCard(name);
  if (MEERUS_NAMES.includes(name))
    return meerusCard(name);
  if (GRANOLAH_NAMES.includes(name))
    return granolahCard(name);
  if (ELEC_NAMES.includes(name))
    return elecCard(name);
  if (CHEELAI_NAMES.includes(name))
    return cheelaiCard(name);
  if (LEMO_NAMES.includes(name))
    return lemoCard(name);
  if (EREN_NAMES.includes(name))
    return erenCard(name);
  if (MIKASA_NAMES.includes(name))
    return mikasaCard(name);
  if (ARMIN_NAMES.includes(name))
    return arminCard(name);
  if (LEVI_NAMES.includes(name))
    return leviCard(name);
  if (ERWIN_NAMES.includes(name))
    return erwinCard(name);
  if (HANGE_NAMES.includes(name))
    return hangeCard(name);
  if (SASHA_NAMES.includes(name))
    return sashaCard(name);
  if (REINER_NAMES.includes(name))
    return reinerCard(name);
  if (RYUOU_NAMES.includes(name))
    return ryuouCard(name);
  if (ZOMA_NAMES.includes(name))
    return zomaCard(name);
  if (BARAMOS_NAMES.includes(name))
    return baramosCard(name);
  if (PISARO_NAMES.includes(name))
    return pisaroCard(name);
  if (ESTARK_NAMES.includes(name))
    return estarkCard(name);
  if (TERRY_NAMES.includes(name))
    return terryCard(name);
  if (ARENA_NAMES.includes(name))
    return arenaCard(name);
  if (CLIFT_NAMES.includes(name))
    return cliftCard(name);
  if (NOGI_NAMES.includes(name))
    return nogiCard(name);
  if (NOZAKI_NAMES.includes(name))
    return nozakiCard(name);
  if (DRUM_NAMES.includes(name))
    return drumCard(name);
  if (BEKI_NAMES.includes(name))
    return bekiCard(name);
  if (NOKORU_NAMES.includes(name))
    return nokoruCard(name);
  if (JAMINE_NAMES.includes(name))
    return jamineCard(name);
  if (KUROSU_NAMES.includes(name))
    return kurosuCard(name);
  if (SHINJO_NAMES.includes(name))
    return shinjoCard(name);
  if (ZELDA_NAMES.includes(name))
    return zeldaCard(name);
  if (GANONDORF_NAMES.includes(name))
    return ganondorfCard(name);
  if (MIDNA_NAMES.includes(name))
    return midnaCard(name);
  if (TETRA_NAMES.includes(name))
    return tetraCard(name);
  if (MIPHA_NAMES.includes(name))
    return miphaCard(name);
  if (URBOSA_NAMES.includes(name))
    return urbosaCard(name);
  if (IMPA_NAMES.includes(name))
    return impaCard(name);
  if (SHEIK_NAMES.includes(name))
    return sheikCard(name);
  if (DARUK_NAMES.includes(name))
    return darukCard(name);
  if (REVALI_NAMES.includes(name))
    return revaliCard(name);
  if (SIDON_NAMES.includes(name))
    return sidonCard(name);
  if (TEBA_NAMES.includes(name))
    return tebaCard(name);
  if (YUNOBO_NAMES.includes(name))
    return yunoboCard(name);
  if (RIJU_NAMES.includes(name))
    return rijuCard(name);
  if (PURAH_NAMES.includes(name))
    return purahCard(name);
  if (KOHGA_NAMES.includes(name))
    return kohgaCard(name);
  if (SARIA_NAMES.includes(name))
    return sariaCard(name);
  if (RUTO_NAMES.includes(name))
    return rutoCard(name);
  if (ARYLL_NAMES.includes(name))
    return aryllCard(name);
  if (BOKOBLIN_NAMES.includes(name))
    return bokoblinCard(name);
  if (MOBLIN_NAMES.includes(name))
    return moblinCard(name);
  if (LIZALFOS_NAMES.includes(name))
    return lizalfosCard(name);
  if (LYNEL_NAMES.includes(name))
    return lynelCard(name);
  if (HINOX_NAMES.includes(name))
    return hinoxCard(name);
  if (TALUS_NAMES.includes(name))
    return talusCard(name);
  if (GUARDIAN_NAMES.includes(name))
    return guardianCard(name);
  if (CHUCHU_NAMES.includes(name))
    return chuchuCard(name);
  if (BAHOSHINO_NAMES.includes(name))
    return bahoshinoCard(name);
  if (BANONOMI_NAMES.includes(name))
    return banonomiCard(name);
  if (BASERIKA_NAMES.includes(name))
    return baserikaCard(name);
  if (BAAYANE_NAMES.includes(name))
    return baayaneCard(name);
  if (BAHINA_NAMES.includes(name))
    return bahinaCard(name);
  if (BAARU_NAMES.includes(name))
    return baaruCard(name);
  if (BAHIFUMI_NAMES.includes(name))
    return bahifumiCard(name);
  if (BAYUUKA_NAMES.includes(name))
    return bayuukaCard(name);
  if (BANERU_NAMES.includes(name))
    return baneruCard(name);
  if (XENOSHULK_NAMES.includes(name))
    return xenoshulkCard(name);
  if (XENOFIORA_NAMES.includes(name))
    return xenofioraCard(name);
  if (XENOREX_NAMES.includes(name))
    return xenorexCard(name);
  if (XENOPYRA_NAMES.includes(name))
    return xenopyraCard(name);
  if (XENOMITHRA_NAMES.includes(name))
    return xenomithraCard(name);
  if (XENONOAH_NAMES.includes(name))
    return xenonoahCard(name);
  if (XENOMIO_NAMES.includes(name))
    return xenomioCard(name);
  if (XENOFEI_NAMES.includes(name))
    return xenofeiCard(name);
  if (FATESABER_NAMES.includes(name))
    return fatesaberCard(name);
  if (FATEGILGAMESH_NAMES.includes(name))
    return fategilgameshCard(name);
  if (FATEEMIYA_NAMES.includes(name))
    return fateemiyaCard(name);
  if (FATERIN_NAMES.includes(name))
    return faterinCard(name);
  if (FATECU_NAMES.includes(name))
    return fatecuCard(name);
  if (FATEJEANNE_NAMES.includes(name))
    return fatejeanneCard(name);
  if (FATESHIROU_NAMES.includes(name))
    return fateshirouCard(name);
  if (FATEMEDEA_NAMES.includes(name))
    return fatemedeaCard(name);
  if (CHIRAFAL_NAMES.includes(name))
    return chirafalCard(name);
  if (CHIOCZY_NAMES.includes(name))
    return chioczyCard(name);
  if (CHIBADENI_NAMES.includes(name))
    return chibadeniCard(name);
  if (CHIJOLENTA_NAMES.includes(name))
    return chijolentaCard(name);
  if (CHIHUBERT_NAMES.includes(name))
    return chihubertCard(name);
  if (CHINOWAK_NAMES.includes(name))
    return chinowakCard(name);
  if (THOR_NAMES.includes(name))
    return thorCard(name);
  if (STITCH_NAMES.includes(name))
    return stitchCard(name);
  if (KIRYU_NAMES.includes(name))
    return kiryuCard(name);
  if (RYU_NAMES.includes(name))
    return ryuCard(name);
  if (CHUNLI_NAMES.includes(name))
    return chunliCard(name);
  if (JINKAZAMA_NAMES.includes(name))
    return jinkazamaCard(name);
  if (LAMBALL_NAMES.includes(name))
    return lamballCard(name);
  if (CHILLET_NAMES.includes(name))
    return chilletCard(name);
  if (ANUBISPAL_NAMES.includes(name))
    return anubispalCard(name);
  if (CUREBLACK_NAMES.includes(name))
    return cureblackCard(name);
  if (CUREWHITE_NAMES.includes(name))
    return curewhiteCard(name);
  if (CUREBLOSSOM_NAMES.includes(name))
    return cureblossomCard(name);
  if (RIDERICHIGO_NAMES.includes(name))
    return riderichigoCard(name);
  if (RIDERKUUGA_NAMES.includes(name))
    return riderkuugaCard(name);
  if (SHADOWMOON_NAMES.includes(name))
    return shadowmoonCard(name);
  if (AKARANGER_NAMES.includes(name))
    return akarangerCard(name);
  if (GOKAIRED_NAMES.includes(name))
    return gokairedCard(name);
  if (OSOMATSU_NAMES.includes(name))
    return osomatsuCard(name);
  if (BAKABONPAPA_NAMES.includes(name))
    return bakabonpapaCard(name);
  if (SHINCHAN_NAMES.includes(name))
    return shinchanCard(name);
  if (BOCCHI_NAMES.includes(name))
    return bocchiCard(name);
  if (LIKO_NAMES.includes(name))
    return likoCard(name);
  if (SANGO_NAMES.includes(name))
    return sangoCard(name);
  if (NOBITA_NAMES.includes(name))
    return nobitaCard(name);
  if (ATOM_NAMES.includes(name))
    return atomCard(name);
  if (ANPANMAN_NAMES.includes(name))
    return anpanmanCard(name);
  if (BAIKINMAN_NAMES.includes(name))
    return baikinmanCard(name);
  if (TANJIRO_NAMES.includes(name))
    return tanjiroCard(name);
  if (KASUGAIGARASU_NAMES.includes(name))
    return kasugaigarasuCard(name);
  if (HATSUNEMIKU_NAMES.includes(name))
    return hatsunemikuCard(name);
  if (NEWT_NAMES.includes(name))
    return newtCard(name);
  if (PAIMON_NAMES.includes(name))
    return paimonCard(name);
  if (GANYU_NAMES.includes(name))
    return ganyuCard(name);
  if (KAFKA_NAMES.includes(name))
    return kafkaCard(name);
  if (MONIKA_NAMES.includes(name))
    return monikaCard(name);
  if (SAYORI_NAMES.includes(name))
    return sayoriCard(name);
  if (NATSUKIDDLC_NAMES.includes(name))
    return natsukiddlcCard(name);
  if (YURIDDLC_NAMES.includes(name))
    return yuriddlcCard(name);
  if (SANS_NAMES.includes(name))
    return sansCard(name);
  if (PAPYRUS_NAMES.includes(name))
    return papyrusCard(name);
  if (CAIM_NAMES.includes(name))
    return caimCard(name);
  if (JILL_NAMES.includes(name))
    return jillCard(name);
  if (TYRANT_NAMES.includes(name))
    return tyrantCard(name);
  if (MONOKUMA_NAMES.includes(name))
    return monokumaCard(name);
  if (NAEGI_NAMES.includes(name))
    return naegiCard(name);
  if (SUDA_NAMES.includes(name))
    return sudaCard(name);
  if (KAMAITORU_NAMES.includes(name))
    return kamaitoruCard(name);
  if (BASILOMORI_NAMES.includes(name))
    return basilomoriCard(name);
  if (SHIROGANE_NAMES.includes(name))
    return shiroganeCard(name);
  if (KERORO_NAMES.includes(name))
    return keroroCard(name);
  if (GIRORO_NAMES.includes(name))
    return giroroCard(name);
  if (ANLUCIA_NAMES.includes(name))
    return anluciaCard(name);
  if (HYUZA_NAMES.includes(name))
    return hyuzaCard(name);
  if (ESTELLA_NAMES.includes(name))
    return estellaCard(name);
  if (YOROI_NAMES.includes(name))
    return yoroiCard(name);
  if (ANOKO_NAMES.includes(name))
    return anokoCard(name);
  if (ODE_NAMES.includes(name))
    return odeCard(name);
  if (NYANKO_NAMES.includes(name))
    return nyankoCard(name);
  if (TANKNEKO_NAMES.includes(name))
    return tanknekoCard(name);
  if (TITANNEKO_NAMES.includes(name))
    return titannekoCard(name);
  if (OOETAKAYUKI_NAMES.includes(name))
    return ooetakayukiCard(name);
  if (KATOJUN_NAMES.includes(name))
    return katojunCard(name);
  if (KIYO_NAMES.includes(name))
    return kiyoCard(name);
  if (SHINEHARU_NAMES.includes(name))
    return shineharuCard(name);
  if (SHINEKYOKA_NAMES.includes(name))
    return shinekyokaCard(name);
  if (SHIN_NAMES.includes(name))
    return shinCard(name);
  if (EISEI_NAMES.includes(name))
    return eiseiCard(name);
  if (OUKI_NAMES.includes(name))
    return oukiCard(name);
  if (KYOUKAI_NAMES.includes(name))
    return kyoukaiCard(name);
  if (RIBOKU_NAMES.includes(name))
    return ribokuCard(name);
  if (KANKI_NAMES.includes(name))
    return kankiCard(name);
  if (YOUTANWA_NAMES.includes(name))
    return youtanwaCard(name);
  if (KARYOUTEN_NAMES.includes(name))
    return karyoutenCard(name);
  if (SUGIMOTO_NAMES.includes(name))
    return sugimotoCard(name);
  if (ASIRPA_NAMES.includes(name))
    return asirpaCard(name);
  if (SHIRAISHI_NAMES.includes(name))
    return shiraishiCard(name);
  if (OGATA_NAMES.includes(name))
    return ogataCard(name);
  if (HIJIKATA_NAMES.includes(name))
    return hijikataCard(name);
  if (TSURUMI_NAMES.includes(name))
    return tsurumiCard(name);
  if (TANIGAKI_NAMES.includes(name))
    return tanigakiCard(name);
  if (TSUKISHIMA_NAMES.includes(name))
    return tsukishimaCard(name);
  if (SQUIRTLE_NAMES.includes(name))
    return squirtleCard(name);
  if (WARTORTLE_NAMES.includes(name))
    return wartortleCard(name);
  if (BLASTOISE_GMAX_NAMES.includes(name))
    return blastoiseGigantamaxCard(name);
  if (BLASTOISE_NAMES.includes(name))
    return blastoiseCard(name);
  if (CHIKORITA_NAMES.includes(name))
    return chikoritaCard(name);
  if (BAYLEEF_NAMES.includes(name))
    return bayleefCard(name);
  if (MEGANIUM_NAMES.includes(name))
    return meganiumCard(name);
  if (CYNDAQUIL_NAMES.includes(name))
    return cyndaquilCard(name);
  if (QUILAVA_NAMES.includes(name))
    return quilavaCard(name);
  if (TYPHLOSION_NAMES.includes(name))
    return typhlosionCard(name);
  if (TOTODILE_NAMES.includes(name))
    return totodileCard(name);
  if (CROCONAW_NAMES.includes(name))
    return croconawCard(name);
  if (FERALIGATR_NAMES.includes(name))
    return feraligatrCard(name);
  if (SENTRET_NAMES.includes(name))
    return sentretCard(name);
  if (FURRET_NAMES.includes(name))
    return furretCard(name);
  if (HOOTHOOT_NAMES.includes(name))
    return hoothootCard(name);
  if (NOCTOWL_NAMES.includes(name))
    return noctowlCard(name);
  if (LEDYBA_NAMES.includes(name))
    return ledybaCard(name);
  if (LEDIAN_NAMES.includes(name))
    return ledianCard(name);
  if (SPINARAK_NAMES.includes(name))
    return spinarakCard(name);
  if (ARIADOS_NAMES.includes(name))
    return ariadosCard(name);
  if (CROBAT_NAMES.includes(name))
    return crobatCard(name);
  if (CHINCHOU_NAMES.includes(name))
    return chinchouCard(name);
  if (LANTURN_NAMES.includes(name))
    return lanturnCard(name);
  if (PICHU_NAMES.includes(name))
    return pichuCard(name);
  if (CLEFFA_NAMES.includes(name))
    return cleffaCard(name);
  if (IGGLYBUFF_NAMES.includes(name))
    return igglybuffCard(name);
  if (TOGEPI_NAMES.includes(name))
    return togepiCard(name);
  if (TOGETIC_NAMES.includes(name))
    return togeticCard(name);
  if (TOGEKISS_NAMES.includes(name))
    return togekissCard(name);
  if (NATU_NAMES.includes(name))
    return natuCard(name);
  if (XATU_NAMES.includes(name))
    return xatuCard(name);
  if (MAREEP_NAMES.includes(name))
    return mareepCard(name);
  if (FLAAFFY_NAMES.includes(name))
    return flaaffyCard(name);
  if (AMPHAROS_NAMES.includes(name))
    return ampharosCard(name);
  if (BELLOSSOM_NAMES.includes(name))
    return bellossomCard(name);
  if (MARILL_NAMES.includes(name))
    return marillCard(name);
  if (AZUMARILL_NAMES.includes(name))
    return azumarillCard(name);
  if (SUDOWOODO_NAMES.includes(name))
    return sudowoodoCard(name);
  if (POLITOED_NAMES.includes(name))
    return politoedCard(name);
  if (HOPPIP_NAMES.includes(name))
    return hoppipCard(name);
  if (SKIPLOOM_NAMES.includes(name))
    return skiploomCard(name);
  if (JUMPLUFF_NAMES.includes(name))
    return jumpluffCard(name);
  if (AIPOM_NAMES.includes(name))
    return aipomCard(name);
  if (AMBIPOM_NAMES.includes(name))
    return ambipomCard(name);
  if (SUNKERN_NAMES.includes(name))
    return sunkernCard(name);
  if (SUNFLORA_NAMES.includes(name))
    return sunfloraCard(name);
  if (YANMA_NAMES.includes(name))
    return yanmaCard(name);
  if (YANMEGA_NAMES.includes(name))
    return yanmegaCard(name);
  if (WOOPER_NAMES.includes(name))
    return wooperCard(name);
  if (PWOOPER_NAMES.includes(name))
    return pwooperCard(name);
  if (QUAGSIRE_NAMES.includes(name))
    return quagsireCard(name);
  if (ESPEON_NAMES.includes(name))
    return espeonCard(name);
  if (UMBREON_NAMES.includes(name))
    return umbreonCard(name);
  if (MURKROW_NAMES.includes(name))
    return murkrowCard(name);
  if (HONCHKROW_NAMES.includes(name))
    return honchkrowCard(name);
  if (SLOWKING_NAMES.includes(name))
    return slowkingCard(name);
  if (GSLOWKING_NAMES.includes(name))
    return gslowkingCard(name);
  if (MISDREAVUS_NAMES.includes(name))
    return misdreavusCard(name);
  if (UNOWN_NAMES.includes(name))
    return unownCard(name);
  if (WOBBUFFET_NAMES.includes(name))
    return wobbuffetCard(name);
  if (GIRAFARIG_NAMES.includes(name))
    return girafarigCard(name);
  if (FARIGIRAF_NAMES.includes(name))
    return farigirafCard(name);
  if (PINECO_NAMES.includes(name))
    return pinecoCard(name);
  if (FORRETRESS_NAMES.includes(name))
    return forretressCard(name);
  if (DUNSPARCE_NAMES.includes(name))
    return dunsparceCard(name);
  if (DUDUNSPARCE_NAMES.includes(name))
    return dudunsparceCard(name);
  if (GLIGAR_NAMES.includes(name))
    return gligarCard(name);
  if (GLISCOR_NAMES.includes(name))
    return gliscorCard(name);
  if (SNUBBULL_NAMES.includes(name))
    return snubbullCard(name);
  if (GRANBULL_NAMES.includes(name))
    return granbullCard(name);
  if (QWILFISH_NAMES.includes(name))
    return qwilfishCard(name);
  if (HQWILFISH_NAMES.includes(name))
    return hqwilfishCard(name);
  if (OVERQWIL_NAMES.includes(name))
    return overqwilCard(name);
  if (SCIZOR_NAMES.includes(name))
    return scizorCard(name);
  if (SHUCKLE_NAMES.includes(name))
    return shuckleCard(name);
  if (HERACROSS_NAMES.includes(name))
    return heracrossCard(name);
  if (SNEASEL_NAMES.includes(name))
    return sneaselCard(name);
  if (HSNEASEL_NAMES.includes(name))
    return hsneaselCard(name);
  if (WEAVILE_NAMES.includes(name))
    return weavileCard(name);
  if (TEDDIURSA_NAMES.includes(name))
    return teddiursaCard(name);
  if (URSARING_NAMES.includes(name))
    return ursaringCard(name);
  if (URSALUNA_NAMES.includes(name))
    return ursalunaCard(name);
  if (SLUGMA_NAMES.includes(name))
    return slugmaCard(name);
  if (MAGCARGO_NAMES.includes(name))
    return magcargoCard(name);
  if (SWINUB_NAMES.includes(name))
    return swinubCard(name);
  if (PILOSWINE_NAMES.includes(name))
    return piloswineCard(name);
  if (MAMOSWINE_NAMES.includes(name))
    return mamoswineCard(name);
  if (CORSOLA_NAMES.includes(name))
    return corsolaCard(name);
  if (GCORSOLA_NAMES.includes(name))
    return gcorsolaCard(name);
  if (REMORAID_NAMES.includes(name))
    return remoraidCard(name);
  if (OCTILLERY_NAMES.includes(name))
    return octilleryCard(name);
  if (DELIBIRD_NAMES.includes(name))
    return delibirdCard(name);
  if (MANTINE_NAMES.includes(name))
    return mantineCard(name);
  if (SKARMORY_NAMES.includes(name))
    return skarmoryCard(name);
  if (HOUNDOUR_NAMES.includes(name))
    return houndourCard(name);
  if (HOUNDOOM_NAMES.includes(name))
    return houndoomCard(name);
  if (KINGDRA_NAMES.includes(name))
    return kingdraCard(name);
  if (PHANPY_NAMES.includes(name))
    return phanpyCard(name);
  if (DONPHAN_NAMES.includes(name))
    return donphanCard(name);
  if (PORYGON2_NAMES.includes(name))
    return porygon2Card(name);
  if (PORYGONZ_NAMES.includes(name))
    return porygonzCard(name);
  if (STANTLER_NAMES.includes(name))
    return stantlerCard(name);
  if (WYRDEER_NAMES.includes(name))
    return wyrdeerCard(name);
  if (SMEARGLE_NAMES.includes(name))
    return smeargleCard(name);
  if (TYROGUE_NAMES.includes(name))
    return tyrogueCard(name);
  if (HITMONTOP_NAMES.includes(name))
    return hitmontopCard(name);
  if (SMOOCHUM_NAMES.includes(name))
    return smoochumCard(name);
  if (ELEKID_NAMES.includes(name))
    return elekidCard(name);
  if (MAGBY_NAMES.includes(name))
    return magbyCard(name);
  if (MILTANK_NAMES.includes(name))
    return miltankCard(name);
  if (BLISSEY_NAMES.includes(name))
    return blisseyCard(name);
  if (RAIKOU_NAMES.includes(name))
    return raikouCard(name);
  if (ENTEI_NAMES.includes(name))
    return enteiCard(name);
  if (SUICUNE_NAMES.includes(name))
    return suicuneCard(name);
  if (LARVITAR_NAMES.includes(name))
    return larvitarCard(name);
  if (PUPITAR_NAMES.includes(name))
    return pupitarCard(name);
  if (TYRANITAR_NAMES.includes(name))
    return tyranitarCard(name);
  if (LUGIA_NAMES.includes(name))
    return lugiaCard(name);
  if (KANARI_NAMES.includes(name))
    return kanariCard(name);
  if (HOOH_NAMES.includes(name))
    return hoohCard(name);
  if (CELEBI_NAMES.includes(name))
    return celebiCard(name);
  if (RAICHU_NAMES.includes(name))
    return raichuCard(name);
  if (PIDGEY_NAMES.includes(name))
    return pidgeyCard(name);
  if (PIDGEOTTO_NAMES.includes(name))
    return pidgeottoCard(name);
  if (PIDGEOT_NAMES.includes(name))
    return pidgeotCard(name);
  if (RATTATA_NAMES.includes(name))
    return rattataCard(name);
  if (RATICATE_NAMES.includes(name))
    return raticateCard(name);
  if (CATERPIE_NAMES.includes(name))
    return caterpieCard(name);
  if (METAPOD_NAMES.includes(name))
    return metapodCard(name);
  if (BUTTERFREE_GMAX_NAMES.includes(name))
    return butterfreeGigantamaxCard(name);
  if (BUTTERFREE_NAMES.includes(name))
    return butterfreeCard(name);
  if (SPEAROW_NAMES.includes(name))
    return spearowCard(name);
  if (FEAROW_NAMES.includes(name))
    return fearowCard(name);
  if (WEEDLE_NAMES.includes(name))
    return weedleCard(name);
  if (KAKUNA_NAMES.includes(name))
    return kakunaCard(name);
  if (BEEDRILL_NAMES.includes(name))
    return beedrillCard(name);
  if (EKANS_NAMES.includes(name))
    return ekansCard(name);
  if (ARBOK_NAMES.includes(name))
    return arbokCard(name);
  if (KOFFING_NAMES.includes(name))
    return koffingCard(name);
  if (WEEZING_NAMES.includes(name))
    return weezingCard(name);
  if (SANDSHREW_NAMES.includes(name))
    return sandshrewCard(name);
  if (SANDSLASH_NAMES.includes(name))
    return sandslashCard(name);
  if (NIDORANF_NAMES.includes(name))
    return nidoranfCard(name);
  if (NIDORANM_NAMES.includes(name))
    return nidoranmCard(name);
  if (NIDORINO_NAMES.includes(name))
    return nidorinoCard(name);
  if (NIDORINA_NAMES.includes(name))
    return nidorinaCard(name);
  if (NIDOQUEEN_NAMES.includes(name))
    return nidoqueenCard(name);
  if (NIDOKING_NAMES.includes(name))
    return nidokingCard(name);
  if (ASANDSHREW_NAMES.includes(name))
    return asandshrewCard(name);
  if (ASANDSLASH_NAMES.includes(name))
    return asandslashCard(name);
  if (CLEFAIRY_NAMES.includes(name))
    return clefairyCard(name);
  if (CLEFABLE_NAMES.includes(name))
    return clefableCard(name);
  if (VULPIX_NAMES.includes(name))
    return vulpixCard(name);
  if (NINETALES_NAMES.includes(name))
    return ninetalesCard(name);
  if (AVULPIX_NAMES.includes(name))
    return avulpixCard(name);
  if (ANINETALES_NAMES.includes(name))
    return aninetalesCard(name);
  if (JIGGLYPUFF_NAMES.includes(name))
    return jigglypuffCard(name);
  if (WIGGLYTUFF_NAMES.includes(name))
    return wigglytuffCard(name);
  if (ZUBAT_NAMES.includes(name))
    return zubatCard(name);
  if (GOLBAT_NAMES.includes(name))
    return golbatCard(name);
  if (ODDISH_NAMES.includes(name))
    return oddishCard(name);
  if (GLOOM_NAMES.includes(name))
    return gloomCard(name);
  if (VILEPLUME_NAMES.includes(name))
    return vileplumeCard(name);
  if (PARAS_NAMES.includes(name))
    return parasCard(name);
  if (PARASECT_NAMES.includes(name))
    return parasectCard(name);
  if (VENONAT_NAMES.includes(name))
    return venonatCard(name);
  if (VENOMOTH_NAMES.includes(name))
    return venomothCard(name);
  if (DIGLETT_NAMES.includes(name))
    return diglettCard(name);
  if (DUGTRIO_NAMES.includes(name))
    return dugtrioCard(name);
  if (ADIGLETT_NAMES.includes(name))
    return adiglettCard(name);
  if (ADUGTRIO_NAMES.includes(name))
    return adugtrioCard(name);
  if (MEOWTH_GMAX_NAMES.includes(name))
    return meowthGigantamaxCard(name);
  if (MEOWTH_NAMES.includes(name))
    return meowthCard(name);
  if (PERSIAN_NAMES.includes(name))
    return persianCard(name);
  if (AMEOWTH_NAMES.includes(name))
    return ameowthCard(name);
  if (APERSIAN_NAMES.includes(name))
    return apersianCard(name);
  if (PSYDUCK_NAMES.includes(name))
    return psyduckCard(name);
  if (GOLDUCK_NAMES.includes(name))
    return golduckCard(name);
  if (MANKEY_NAMES.includes(name))
    return mankeyCard(name);
  if (PRIMEAPE_NAMES.includes(name))
    return primeapeCard(name);
  if (GROWLITHE_NAMES.includes(name))
    return growlitheCard(name);
  if (HGROWLITHE_NAMES.includes(name))
    return hgrowlitheCard(name);
  if (ARCANINE_NAMES.includes(name))
    return arcanineCard(name);
  if (HARCANINE_NAMES.includes(name))
    return harcanineCard(name);
  if (POLIWAG_NAMES.includes(name))
    return poliwagCard(name);
  if (POLIWHIRL_NAMES.includes(name))
    return poliwhirlCard(name);
  if (POLIWRATH_NAMES.includes(name))
    return poliwrathCard(name);
  if (ABRA_NAMES.includes(name))
    return abraCard(name);
  if (KADABRA_NAMES.includes(name))
    return kadabraCard(name);
  if (ALAKAZAM_NAMES.includes(name))
    return alakazamCard(name);
  if (MACHOP_NAMES.includes(name))
    return machopCard(name);
  if (MACHOKE_NAMES.includes(name))
    return machokeCard(name);
  if (MACHAMP_GMAX_NAMES.includes(name))
    return machampGigantamaxCard(name);
  if (MACHAMP_NAMES.includes(name))
    return machampCard(name);
  if (BELLSPROUT_NAMES.includes(name))
    return bellsproutCard(name);
  if (WEEPINBELL_NAMES.includes(name))
    return weepinbellCard(name);
  if (VICTREEBEL_NAMES.includes(name))
    return victreebelCard(name);
  if (TENTACOOL_NAMES.includes(name))
    return tentacoolCard(name);
  if (TENTACRUEL_NAMES.includes(name))
    return tentacruelCard(name);
  if (GEODUDE_NAMES.includes(name))
    return geodudeCard(name);
  if (AGEODUDE_NAMES.includes(name))
    return ageodudeCard(name);
  if (GRAVELER_NAMES.includes(name))
    return gravelerCard(name);
  if (AGRAVELER_NAMES.includes(name))
    return agravelerCard(name);
  if (GOLEM_NAMES.includes(name))
    return golemCard(name);
  if (AGOLEM_NAMES.includes(name))
    return agolemCard(name);
  if (PONYTA_NAMES.includes(name))
    return ponytaCard(name);
  if (RAPIDASH_NAMES.includes(name))
    return rapidashCard(name);
  if (GPONYTA_NAMES.includes(name))
    return gponytaCard(name);
  if (GRAPIDASH_NAMES.includes(name))
    return grapidashCard(name);
  if (SLOWPOKE_NAMES.includes(name))
    return slowpokeCard(name);
  if (GSLOWPOKE_NAMES.includes(name))
    return gslowpokeCard(name);
  if (SLOWBRO_NAMES.includes(name))
    return slowbroCard(name);
  if (GSLOWBRO_NAMES.includes(name))
    return gslowbroCard(name);
  if (MAGNEMITE_NAMES.includes(name))
    return magnemiteCard(name);
  if (MAGNETON_NAMES.includes(name))
    return magnetonCard(name);
  if (FARFETCHD_NAMES.includes(name))
    return farfetchdCard(name);
  if (GFARFETCHD_NAMES.includes(name))
    return gfarfetchdCard(name);
  if (DODUO_NAMES.includes(name))
    return doduoCard(name);
  if (DODRIO_NAMES.includes(name))
    return dodrioCard(name);
  if (SEEL_NAMES.includes(name))
    return seelCard(name);
  if (DEWGONG_NAMES.includes(name))
    return dewgongCard(name);
  if (GRIMER_NAMES.includes(name))
    return grimerCard(name);
  if (AGRIMER_NAMES.includes(name))
    return agrimerCard(name);
  if (MUK_NAMES.includes(name))
    return mukCard(name);
  if (AMUK_NAMES.includes(name))
    return amukCard(name);
  if (SHELLDER_NAMES.includes(name))
    return shellderCard(name);
  if (CLOYSTER_NAMES.includes(name))
    return cloysterCard(name);
  if (GASTLY_NAMES.includes(name))
    return gastlyCard(name);
  if (HAUNTER_NAMES.includes(name))
    return haunterCard(name);
  if (GENGAR_GMAX_NAMES.includes(name))
    return gengarGigantamaxCard(name);
  if (GENGAR_NAMES.includes(name))
    return gengarCard(name);
  if (ONIX_NAMES.includes(name))
    return onixCard(name);
  if (STEELIX_NAMES.includes(name))
    return steelixCard(name);
  if (DROWZEE_NAMES.includes(name))
    return drowzeeCard(name);
  if (HYPNO_NAMES.includes(name))
    return hypnoCard(name);
  if (KRABBY_NAMES.includes(name))
    return krabbyCard(name);
  if (KINGLER_GMAX_NAMES.includes(name))
    return kinglerGigantamaxCard(name);
  if (KINGLER_NAMES.includes(name))
    return kinglerCard(name);
  if (VOLTORB_NAMES.includes(name))
    return voltorbCard(name);
  if (HVOLTORB_NAMES.includes(name))
    return hvoltorbCard(name);
  if (ELECTRODE_NAMES.includes(name))
    return electrodeCard(name);
  if (HELECTRODE_NAMES.includes(name))
    return helectrodeCard(name);
  if (EXEGGCUTE_NAMES.includes(name))
    return exeggcuteCard(name);
  if (EXEGGUTOR_NAMES.includes(name))
    return exeggutorCard(name);
  if (AEXEGGUTOR_NAMES.includes(name))
    return aexeggutorCard(name);
  if (CUBONE_NAMES.includes(name))
    return cuboneCard(name);
  if (MAROWAK_NAMES.includes(name))
    return marowakCard(name);
  if (AMAROWAK_NAMES.includes(name))
    return amarowakCard(name);
  if (HITMONLEE_NAMES.includes(name))
    return hitmonleeCard(name);
  if (HITMONCHAN_NAMES.includes(name))
    return hitmonchanCard(name);
  if (LICKITUNG_NAMES.includes(name))
    return lickitungCard(name);
  if (GWEEZING_NAMES.includes(name))
    return gweezingCard(name);
  if (RHYHORN_NAMES.includes(name))
    return rhyhornCard(name);
  if (RHYDON_NAMES.includes(name))
    return rhydonCard(name);
  if (CHANSEY_NAMES.includes(name))
    return chanseyCard(name);
  if (TANGELA_NAMES.includes(name))
    return tangelaCard(name);
  if (KANGASKHAN_NAMES.includes(name))
    return kangaskhanCard(name);
  if (HORSEA_NAMES.includes(name))
    return horseaCard(name);
  if (SEADRA_NAMES.includes(name))
    return seadraCard(name);
  if (GOLDEEN_NAMES.includes(name))
    return goldeenCard(name);
  if (SEAKING_NAMES.includes(name))
    return seakingCard(name);
  if (STARYU_NAMES.includes(name))
    return staryuCard(name);
  if (STARMIE_NAMES.includes(name))
    return starmieCard(name);
  if (MRMIME_NAMES.includes(name))
    return mrmimeCard(name);
  if (GMRMIME_NAMES.includes(name))
    return gmrmimeCard(name);
  if (SCYTHER_NAMES.includes(name))
    return scytherCard(name);
  if (JYNX_NAMES.includes(name))
    return jynxCard(name);
  if (ELECTABUZZ_NAMES.includes(name))
    return electabuzzCard(name);
  if (MAGMAR_NAMES.includes(name))
    return magmarCard(name);
  if (PINSIR_NAMES.includes(name))
    return pinsirCard(name);
  if (TAUROS_NAMES.includes(name))
    return taurosCard(name);
  if (PTAUROSCOMBAT_NAMES.includes(name))
    return ptauroscombatCard(name);
  if (PTAUROSBLAZE_NAMES.includes(name))
    return ptaurosblazeCard(name);
  if (PTAUROSAQUA_NAMES.includes(name))
    return ptaurosaquaCard(name);
  if (MAGIKARP_NAMES.includes(name))
    return magikarpCard(name);
  if (GYARADOS_NAMES.includes(name))
    return gyaradosCard(name);
  if (LAPRAS_GMAX_NAMES.includes(name))
    return laprasGigantamaxCard(name);
  if (LAPRAS_NAMES.includes(name))
    return laprasCard(name);
  if (DITTO_NAMES.includes(name))
    return dittoCard(name);
  if (EEVEE_GMAX_NAMES.includes(name))
    return eeveeGigantamaxCard(name);
  if (EEVEE_NAMES.includes(name))
    return eeveeCard(name);
  if (VAPOREON_NAMES.includes(name))
    return vaporeonCard(name);
  if (JOLTEON_NAMES.includes(name))
    return jolteonCard(name);
  if (FLAREON_NAMES.includes(name))
    return flareonCard(name);
  if (PORYGON_NAMES.includes(name))
    return porygonCard(name);
  if (OMANYTE_NAMES.includes(name))
    return omanyteCard(name);
  if (OMASTAR_NAMES.includes(name))
    return omastarCard(name);
  if (KABUTO_NAMES.includes(name))
    return kabutoCard(name);
  if (KABUTOPS_NAMES.includes(name))
    return kabutopsCard(name);
  if (AERODACTYL_NAMES.includes(name))
    return aerodactylCard(name);
  if (SNORLAX_GMAX_NAMES.includes(name))
    return snorlaxGigantamaxCard(name);
  if (SNORLAX_NAMES.includes(name))
    return snorlaxCard(name);
  if (ARTICUNO_NAMES.includes(name))
    return articunoCard(name);
  if (GARTICUNO_NAMES.includes(name))
    return garticunoCard(name);
  if (ZAPDOS_NAMES.includes(name))
    return zapdosCard(name);
  if (GZAPDOS_NAMES.includes(name))
    return gzapdosCard(name);
  if (MOLTRES_NAMES.includes(name))
    return moltresCard(name);
  if (GMOLTRES_NAMES.includes(name))
    return gmoltresCard(name);
  if (DRATINI_NAMES.includes(name))
    return dratiniCard(name);
  if (DRAGONAIR_NAMES.includes(name))
    return dragonairCard(name);
  if (DRAGONITE_NAMES.includes(name))
    return dragoniteCard(name);
  if (MEWTWO_NAMES.includes(name))
    return mewtwoCard(name);
  if (MEW_NAMES.includes(name))
    return mewCard(name);
  if (ARMOREDMEWTWO_NAMES.includes(name))
    return armoredmewtwoCard(name);
  if (name === "サイタマ")
    return saitamaCard(name);
  if (name === "ドラえもん")
    return doraemonCard(name);
  if (name === "カービィ")
    return kirbyCard(name);
  if (name === "トルネロス")
    return tornadusCard(name);
  if (name === "ミミッキュ")
    return mimikyuCard(name);
  if (name === "ノクティス")
    return noctisCard(name);
  if (name === "孫悟空")
    return gokuCard(name);
  if (name === "スライム")
    return slimeCard(name);
  if (name === "綾小路清隆")
    return ayanokojiCard(name);
  if (name === "ルザミーネ")
    return lusamineCard(name);
  if (HUNTER_NAMES.includes(name))
    return hunterCard(name);
  if (name === "リンク")
    return linkCard(name);
  if (name === "はなかっぱ")
    return hanakappaCard(name);
  if (name === "メタグロス" || name === "めたぐろす")
    return metagrossCard(name);
  if (NANA_NAMES.includes(name))
    return nanaCard(name);
  if (name === "花子くん")
    return hanakoCard(name);
  if (TERRAKION_NAMES.includes(name))
    return terrakionCard(name);
  if (DUO_NAMES.includes(name))
    return duoCard(name);
  if (JIBANYAN_NAMES.includes(name))
    return jibanyanCard(name);
  if (WHISPER_NAMES.includes(name))
    return whisperCard(name);
  if (BUCHINYAN_NAMES.includes(name))
    return buchinyanCard(name);
  if (FUTON_NAMES.includes(name))
    return futonCard(name);
  if (MOKOU_NAMES.includes(name))
    return mokouCard(name);
  if (ENDERDRAGON_NAMES.includes(name))
    return enderDragonCard(name);
  if (HANJOU_NAMES.includes(name))
    return hanjouCard(name);
  if (TAKADA_NAMES.includes(name))
    return takadaCard(name);
  if (YAJU_NAMES.includes(name))
    return yajuCard(name);
  if (MIZOGUCHI_NAMES.includes(name))
    return mizoguchiCard(name);
  if (JOTARO_NAMES.includes(name))
    return jotaroCard(name);
  if (KAKYOIN_NAMES.includes(name))
    return kakyoinCard(name);
  if (GON_NAMES.includes(name))
    return gonCard(name);
  if (MUSASHI_NAMES.includes(name))
    return musashiCard(name);
  if (OKUNI_NAMES.includes(name))
    return okuniCard(name);
  if (NEJIRE_NAMES.includes(name))
    return nejireCard(name);
  if (JIRO_NAMES.includes(name))
    return jiroCard(name);
  if (TAKAMURA_NAMES.includes(name))
    return takamuraCard(name);
  if (YOSHITSUNE_NAMES.includes(name))
    return yoshitsuneCard(name);
  if (GANRYU_NAMES.includes(name))
    return ganryuCard(name);
  if (YUSHA11_NAMES.includes(name))
    return yusha11Card(name);
  const seriesBatchCard = generateSeriesBatchCard(name);
  if (seriesBatchCard)
    return seriesBatchCard;
  if (name === "勇者")
    return yushaCard(name, 11);
  const numberedHero = name.match(/^(?:勇者|ドラクエ|ドラゴンクエスト)(1[01]|[1-9])$/);
  if (numberedHero?.[1])
    return yushaCard(name, parseInt(numberedHero[1], 10));
  return generateOriginalFromName(name);
}
// nda-world-unique-owner-v1: 固定カードがある名前でも、その名前で
// オリジナルカードを生成できる（候補選択の「オリジナルカードを
// 生成」用）。決定的生成なので同じ名前は同じオリジナルになる。
function generateOriginalFromName(rawName) {
  const name = String(rawName).trim();
  const rng = mulberry32(hashName(name));
  const rarity = rollRarity(rng());
  const cls = pick(rng, CLASSES);
  const element = pick(rng, ELEMENTS);
  const mult = RARITY_MULT[rarity];
  const vary = () => 0.88 + rng() * 0.24;
  const stat = (base) => Math.max(1, Math.round(base * mult * vary()));
  const elemSkills = ELEMENT_SKILLS[element];
  const useElementSkill = rng() < 0.5;
  const skill1Name = useElementSkill ? elemSkills[0] : cls.skills[0];
  const skill2Name = useElementSkill ? cls.skills[1] : elemSkills[1];
  const skill1Element = useElementSkill ? element : "normal";
  const skill2Element = useElementSkill ? "normal" : element;
  const skill1Power = Math.min(300, Math.round((100 + rng() * 70) * (0.7 + mult * 0.3)));
  const skill2Power = Math.min(300, Math.round((130 + rng() * 100) * (0.7 + mult * 0.3)));
  const headgear = rarity === "legend" && rng() < 0.5 ? "crown" : pick(rng, cls.headgear);
  const back = rarity === "legend" ? rng() < 0.6 ? "wings" : "cape" : rarity === "ultra" ? rng() < 0.4 ? "cape" : "none" : rng() < 0.15 ? "cape" : "none";
  const appearance = {
    form: formForName(name),
    skin: pick(rng, SKINS),
    hairStyle: Math.floor(rng() * 10),
    hair: pick(rng, HAIRS),
    primary: pick(rng, CLOTHS),
    secondary: pick(rng, CLOTHS),
    accent: ELEMENT_COLORS[element],
    headgear,
    weapon: cls.weapon,
    back,
    eye: pick(rng, EYES)
  };
  const baseCard = {
    name,
    epithet: rng() < 0.6 ? pick(rng, ELEMENT_EPITHETS[element]) : pick(rng, NEUTRAL_EPITHETS),
    classId: cls.id,
    elementId: element,
    rarity,
    hp: clampHp(stat(cls.hp), rarity),
    atk: Math.min(40, stat(cls.atk)),
    intel: stat(cls.intel),
    def: 0, // filled by defenseForCard below
    spd: stat(cls.spd),
    skill1Name,
    skill1Power,
    skill1Desc: null,
    skill1Element,
    skill2Name,
    skill2Power,
    skill2Desc: null,
    skill2Element,
    abilityName: null,
    abilityDesc: null,
    subElementId: null,
    appearance,
    scene: sceneForElement(element)
  };
  baseCard.def = defenseForCard(baseCard);
  const sushi = sushiKindForName(name);
  if (sushi) {
    return {
      ...baseCard,
      epithet: sushi.epithet,
      skill1Name: sushi.skill,
      appearance: {
        ...appearance,
        form: sushi.form,
        skin: sushi.skin,
        primary: sushi.primary,
        secondary: sushi.secondary,
        accent: sushi.accent,
        hair: sushi.hair,
        headgear: "none",
        weapon: "none",
        back: "none"
      }
    };
  }
  return baseCard;
}
function applySushiDesign(gen) {
  const sushi = sushiKindForName(gen.name);
  if (!sushi || gen.appearance.species)
    return gen;
  return {
    ...gen,
    epithet: sushi.epithet,
    skill1Name: sushi.skill,
    skill1Desc: fallbackSkillDesc(sushi.skill), // nda-original-skill-fix-v1 名前と説明を一致させる
    appearance: {
      ...gen.appearance,
      form: sushi.form,
      skin: sushi.skin,
      primary: sushi.primary,
      secondary: sushi.secondary,
      accent: sushi.accent,
      hair: sushi.hair,
      headgear: "none",
      weapon: "none",
      back: "none"
    }
  };
}
var NAME_A = ["ア", "カ", "サ", "タ", "ナ", "ハ", "マ", "ヤ", "ラ", "ゼ", "ギ", "ド", "バ", "ル", "ヴェ", "シャ", "ティ", "ミ", "オ", "グ"];
var NAME_B = ["ル", "ン", "ス", "ト", "ク", "ラ", "ミ", "オ", "ガ", "ド", "ザ", "フィ", "レ", "ナ", "クス", "ベル", "オン", "アス", "イル", "ウロ"];
var NAME_C = ["", "", "ス", "ト", "ン", "ア", "オス", "イス", "ウス", "ドラ", "ゴン", "ファ", "ロス", "ミス", "クス"];
function randomEnemyName(seed) {
  const rng = mulberry32(seed >>> 0);
  return pick(rng, NAME_A) + pick(rng, NAME_B) + pick(rng, NAME_C);
}
// CPU敵プール（2026-12-17 改善）: 以前はほぼポケモンだけ
// （927件中ポケモン偏重）でCPU対戦にポケモン以外が
// ほとんど出なかった。全作品の固定カードのうち、
// 絵（FULL_CARD_ART）があるものだけを集めた一覧に
// 差し替え、ポケモンは約15%に。変身形態
// （キョダイマックス等）は対戦中のみの姿なので除外。
// サイタマは特殊枠として先頭に3件（従来通り）。
var SPECIAL_ENEMY_NAMES = [
  "サイタマ", "サイタマ", "サイタマ", "エレン・イェーガー", "ミカサ・アッカーマン", "アルミン・アルレルト",
  "リヴァイ・アッカーマン", "エルヴィン・スミス", "ハンジ・ゾエ", "サシャ・ブラウス", "ライナー・ブラウン", "ピポトロンK",
  "ウッキーピンク", "ウッキーブルー", "ウッキーレッド", "ウッキーホワイト", "ウッキーイエロー", "ウッキーグリーン",
  "ウッキーオレンジ", "ウッキーキング", "ザ・ヒーロー", "ロウヒーロー", "カオスヒーロー", "アレフ",
  "ヒロコ", "ザイン（真・女神転生）", "高尾裕子", "橘千晶", "新田勇", "氷川",
  "ナホビノ", "アオガミ", "磯野上タオ", "敦田ユヅル", "尋峯ヨーコ", "覚者",
  "メルセデス（ドラゴンズドグマ）", "キナ", "セレナ（ドラゴンズドグマ）", "エリノア", "マデリン", "ジュリアン",
  "フェステ", "オルダス", "バーナビー", "エドマン", "グレゴル", "アッサラーム",
  "レイナード", "サー・ダンカン", "エステラ（ドラゴンズドグマ）", "ウルドラゴン", "ディーサ", "ナデニア",
  "アンヘル", "フリアエ", "イウヴァルト", "ヴェルドレ", "アリオーシュ", "レオナール",
  "セエレ", "マナ（ドラッグオンドラグーン）", "ノウェ", "エリス（ドラッグオンドラグーン）", "ユーリック", "ジスモア",
  "ハンチ", "レグナ", "ゼロ（ドラッグオンドラグーン）", "ワン", "ツー", "スリー",
  "フォウ", "2B", "9S", "A2", "司令官ホワイト", "オペレーター6O",
  "オペレーター21O", "アダム（ニーアオートマタ）", "パスカル", "デボル", "ポポル", "エミール",
  "アネモネ", "リリィ（ニーアオートマタ）", "ジャッカス", "赤い少女", "森の王", "ボーヴォワール",
  "複製された街の機械生命体", "ニーア（少年期）", "ニーア（青年期）", "ヨナ（ニーアレプリカント）", "カイネ", "白の書",
  "黒の書", "魔王（ニーアレプリカント）", "仮面の王", "フィーア", "テュラン", "ハルア",
  "ギデオン（ニーアレプリカント）", "ヤコブ", "ルイーゼ", "フック", "P-33", "カリル",
  "白い少女", "ママ（ニーアリィンカーネーション）", "黒い少女", "機械人形", "ディミス", "アケハ",
  "アルゴー", "ラルス", "グリフ", "ノエル（ニーアリィンカーネーション）", "フィオ（ニーアリィンカーネーション）", "レヴァニア",
  "サリュ", "ユディル", "リオン（ニーアリィンカーネーション）", "063y", "10H", "マリー（ニーアリィンカーネーション）",
  "範馬刃牙", "範馬勇次郎", "範馬ジャック", "範馬勇一郎", "花山薫", "愚地独歩",
  "渋川剛気", "烈海王", "郭海皇", "ピクル", "本部以蔵", "柴千春",
  "鎬昂昇", "鎬紅葉", "ドリアン", "スペック", "柳龍光", "ガムート",
  "イヴェルカーナ", "ムフェト・ジーヴァ", "ティズ・オーリア", "アニエス・オブリージュ", "リングアベル", "イデア・リー",
  "エアリー", "プロビデンス", "ユルヤナ", "ヴィクトリア・F・シュタイン", "ヴィクター・S・コート", "プリン・ア・ラ・モード",
  "ジャン・アンガルド", "ニコライ・ニコラニコフ", "マグノリア・アーチ", "ユウ・ゼネオルシア", "アナゼル・ディー", "レスター・ド・ロッソ",
  "オブリビオン", "エニグマ", "アーサー・ペンドラゴン", "マーガレット・リオネス", "ギルサンダー", "グリアモール",
  "ヘンドリクセン", "ドレファス", "ヘルブラム", "ザラトラス", "ゲラード", "マトローナ",
  "サリエル", "タルミエル", "リュドシエル", "マエル", "キャス・パリーグ", "ワイルド",
  "ウリエンジェ", "グ・ラハ・ティア", "タタル", "ヒルディブランド", "ナナモ・ウル・ナモ", "ラウバーン",
  "メルウィブ", "カヌ・エ・センナ", "アイメリク", "エリディブス", "ハイデリン", "レイヴス",
  "レギス", "シドニー", "アラネア", "タルコット", "アンブラ", "ジャレッド",
  "イドラ", "ニックス", "リベルト", "旅人（空）", "旅人（蛍）", "アンバー",
  "ガイア", "ディルック", "ウェンティ", "クレー", "アルベド", "エウルア",
  "刻晴", "七七", "胡桃", "鍾離", "タルタリヤ", "魈",
  "雷電将軍", "神里綾華", "開拓者", "三月なのか", "丹恒", "姫子",
  "ヴェルト", "銀狼", "刃", "景元", "符玄", "彦卿",
  "白露", "羅刹（崩壊スターレイル）", "飲月", "鏡流", "トパーズ", "フォフォ",
  "アルジェンティ", "黄泉（崩壊スターレイル）", "アベンチュリン", "三橋貴志", "伊藤真司", "今井勝俊",
  "谷川安夫", "赤坂理子", "早川京子", "片桐智司", "相良猛", "中野誠",
  "高崎秀一", "佐川直也", "川崎朋美", "川崎明美", "森川涼子", "森川悟",
  "柳鋭次", "大嶽重弘", "小山太郎", "田中良", "椋木先生", "アイアンクラッド",
  "サイレント", "ディフェクト", "ウォッチャー", "ネオー", "商人（Slay the Spire）", "スミス（Slay the Spire）",
  "狂信者", "リーパー", "セントリー", "ラガヴーリン", "グレムリンの貴族", "グレムリンの魔術師",
  "グレムリンのつかい魔", "グレムリンの暴漢", "スライムボス", "ガーディアン（Slay the Spire）", "ヘクサゴースト", "ブロンズ・オートマトン",
  "チャンプ", "ワスプ", "天命人", "孫悟空（黒神話：悟空）", "二郎神", "猪八戒",
  "老猴子", "袁守誠", "亢金龍", "亢金星君", "四妹", "二姐",
  "三姐", "五妹", "六妹", "紫蛛児", "紅依", "萍萍",
  "牛魔王（黒神話：悟空）", "鉄扇公主", "紅孩児", "黄眉大王", "マシュ・キリエライト", "ジャンヌ・ダルク〔オルタ〕",
  "ネロ・クラウディウス", "沖田総司（FGO）", "宮本武蔵（FGO）", "織田信長（FGO）", "坂田金時", "マーリン（FGO）",
  "スカサハ", "メルトリリス", "BB", "イシュタル（FGO）", "エレシュキガル", "モードレッド",
  "オベロン（FGO）", "ときのそら", "ロボ子さん", "AZKi", "夏色まつり", "百鬼あやめ",
  "大空スバル", "大神ミオ", "猫又おかゆ", "不知火フレア", "白銀ノエル", "角巻わため",
  "常闇トワ", "雪花ラミィ", "獅白ぼたん", "膝丸燈", "小町小吉", "ミッシェル・K・デイヴス",
  "アドルフ・ラインハルト", "マルコス・エリングラッド・ガルシア", "アレックス・カンドリ・スチュワート", "鬼塚慶次", "三条加奈子", "シルヴェスター・アシモフ",
  "イワン・ペレペルキナ", "劉翊武", "エヴァ・フロスト", "紅（テラフォーマーズ）", "爆致嵐", "ジェット（テラフォーマーズ）",
  "八重子", "アレクサンドル・アシモフ", "草間朝太郎", "本郷丈一", "柚木薫", "バトラカ",
  "ピヨ", "アリ", "チンギス", "サム（VIVANT）", "太田梨歩", "山本巧",
  "宇佐美哲也", "長野利彦", "東条翔太", "鈴木祥", "廣瀬瑞稀", "乃木卓",
  "フリスク", "トリエル", "アズゴア", "アズリエル", "フラウィ", "アルフィー",
  "メタトン", "アンダイン", "ナプスタブルーク", "テミー", "マフェット", "ガスター",
  "グリルビー", "モンスターキッド", "ぷんすかマネキン", "ぷんすかみゅうみゅう", "ナイスクリームガイ", "バーガーパンツ",
  "スノードレイク", "ロイヤル・ガード1号", "ロイヤル・ガード2号", "グライド", "グレータードッグ", "レッサードッグ",
  "ドッグミー", "ドッグアミー", "ジェリー", "シャイレーン", "ビブリオフィル", "ファイナル・フロギット",
  "アマルガム", "リーパー・バード", "スノードレイクの母", "キャティ", "フロギット", "ウィムサム",
  "ミゴスプ", "ルークス", "ベジトイド", "モールドスモール", "ナキグト", "マジックポット",
  "ツンデレひこうき", "エンドジェニ", "グラフィック・プラント", "マフェットのペット", "フォトショップフラウィー", "アキラ",
  "リン（ゼンゼロ）", "ニコ・デマラ", "アンビー・デマラ", "ビリー・キッド", "猫宮又奈", "ベン・ビガー",
  "クレタ・ベロボーグ", "アンドー・イワノフ", "グレース・ハワード", "フォン・ライカン", "エレン・ジョー", "星見雅",
  "蒼角", "朱鳶", "青衣", "ジェーン・ドゥ", "月城柳", "バーニス（ゼンゼロ）",
  "鬼方カヨコ", "天雨アコ", "銀鏡イオリ", "火宮チナツ", "白洲アズサ", "下江コハル",
  "浦和ハナコ", "古関ウイ", "聖園ミカ", "剣先ツルギ", "幸運児", "医師",
  "弁護士", "泥棒", "庭師", "マジシャン", "冒険家", "傭兵",
  "空軍", "祭司", "機械技師", "オフェンス", "心眼", "調香師",
  "カウボーイ", "踊り子", "占い師", "納棺師", "探鉱者", "呪術師",
  "トラッパー", "レイス（DBD）", "ヒルビリー", "ナース", "ハグ", "ドクター",
  "シェイプ", "カニバル", "ナイトメア（DBD）", "ピッグ", "クラウン", "スピリット（DBD）",
  "リージョン", "プレイグ", "ゴーストフェイス", "デモゴルゴン", "鬼（DBD）", "デススリンガー",
  "シェリー（ブロスタ）", "コルト（ブロスタ）", "ブル", "ブロック（ブロスタ）", "リコ（ブロスタ）", "スパイク",
  "クロウ（ブロスタ）", "レオン（ブロスタ）", "サンディ（ブロスタ）", "サージ（ブロスタ）", "ジェシー（ブロスタ）", "ダイナマイク",
  "タラ", "モーティス", "ポコ", "エル・プリモ", "ニタ", "ボウ（ブロスタ）",
  "エドガー（ブロスタ）", "ファング（ブロスタ）", "バトルネコ", "キモネコ", "ウシネコ", "ネコノトリ",
  "ネコフィッシュ", "ネコトカゲ", "ネコムート", "ネコヴァルキリー", "ネコダラボッチ", "かさじぞう",
  "ももたろう", "浦島太郎", "かぐやひめ", "ツルの恩返し", "ネコルガ", "アシルガ",
  "樋口楓", "伏見ガク", "叶", "葛葉", "笹木咲", "本間ひまわり",
  "椎名唯華", "魔界ノりりむ", "社築", "加賀美ハヤト", "不破湊", "甲斐田晴",
  "星川サラ", "壱百満天原サロメ", "アンジュ・カトリーナ", "戌亥とこ", "リゼ・ヘルエスタ", "タカヤ",
  "ジン（ペルソナ3）", "チドリ", "ファルロス", "鳥海いさ子", "友近健二", "西脇結子",
  "伏見千尋", "平賀慶介", "ベベ（ペルソナ3）", "末光望美", "早瀬護", "神木秋成",
  "舞子", "北村文吉", "北村光子", "無達", "田中社長", "Y子",
  "柏木典子", "小西尚紀", "海老原あい", "長瀬大輔", "一条康", "松永綾音",
  "上原小夜子", "南絵里", "キツネ（ペルソナ4）", "山野真由美", "生田目太郎", "アメノサギリ",
  "イザナミ（ペルソナ4）", "チョ・サンウ", "カン・セビョク", "オ・イルナム", "チャン・ドクス", "ハン・ミニョ",
  "アリ・アブドゥル", "ジヨン", "ファン・ジュノ", "ハン・ミョンギ", "チョ・ヒョンジュ", "パク・ヨンシク",
  "チャン・グムジャ", "カン・デホ", "ノウル", "パク・ギョンソク", "イム・ジョンデ", "セミ",
  "タノス", "トゥントゥントゥンサフール", "トララレロ・トラララ", "ボンバルディーロ・クロコディーロ", "バレリーナ・カプチーナ", "カプチーノ・アサシーノ",
  "ブルブル・パタピム", "ボネカ・アンバラブ", "リリリ・ラリラ", "トリッピ・トロッピ", "フリゴ・カメロ", "ボンボンビーニ・グジーニ",
  "シグマボーイ", "ガラマラマラマ", "オルカレロ・オルカラ", "トララリタ・トラララ", "トーマス（きかんしゃトーマス）", "エドワード（きかんしゃトーマス）",
  "ヘンリー（きかんしゃトーマス）", "ゴードン（きかんしゃトーマス）", "ジェームス（きかんしゃトーマス）", "パーシー（きかんしゃトーマス）", "トビー（きかんしゃトーマス）", "ダック（きかんしゃトーマス）",
  "ドナルド（きかんしゃトーマス）", "ダグラス（きかんしゃトーマス）", "オリバー（きかんしゃトーマス）", "エミリー（きかんしゃトーマス）", "ヒロ（きかんしゃトーマス）", "スペンサー（きかんしゃトーマス）",
  "ディーゼル（きかんしゃトーマス）", "ボコ（きかんしゃトーマス）", "デイジー（きかんしゃトーマス）", "ビル（きかんしゃトーマス）", "ベン（きかんしゃトーマス）", "レベッカ（きかんしゃトーマス）",
  "黄色い帽子のおじさん", "ドアマン（おさるのジョージ）", "ワイズマン博士", "ピスゲッティさん", "ニョッキ（おさるのジョージ）", "スティーブ（おさるのジョージ）",
  "ベッツィー", "ビル（おさるのジョージ）", "ハンドリー", "マーガレット（おさるのジョージ）", "ジュニア", "ラリー",
  "アリー", "チャーキー", "フレイムス", "ペパロニ", "クラウディア（おさるのジョージ）", "ミセス・ランキン",
  "ミスター・ブルームズベリー", "ボク", "萌", "詩", "おじちゃん", "おばちゃん",
  "ガッツ", "ファット", "メガネ（ぼくのなつやすみ）", "沙織（ぼくのなつやすみ）", "ケン坊", "ケン坊のおじいちゃん",
  "与謝野先生", "ヨシコちゃん", "アニキくん", "タケシ（ぼくのなつやすみ）", "シゲル", "相楽光",
  "仲川洋", "サイモン・ライヒ", "アカムトルム", "ウカムルバス", "グラン・ミラオス", "ダラ・アマデュラ",
  "ゴグマジオス", "オストガロア", "ゾラ・マグダラオス", "アン・イシュワルダ", "ゼノ・ジーヴァ", "マム・タロト",
  "ラージャン特殊個体", "激昂したラージャン", "紅蓮滾るバゼルギウス", "怒り喰らうイビルジョー", "悉くを殲ぼすネルギガンテ", "怨嗟響めくマガイマガド",
  "原初を刻むメル・ゼナ", "雨宮湊", "氷川小雪", "安曇美姫", "日野陽太", "霜島月子",
  "五十嵐翼", "ミナトの母親", "市川京太郎", "山田杏奈", "小林ちひろ", "関根萌子",
  "吉田芹那", "足立翔", "神崎健太", "太田力", "原穂乃香", "南条ハルヤ",
  "山田の母", "山田の父", "職業体験先の店長", "アイリス（白猫プロジェクト）", "キャトラ", "カイル（白猫プロジェクト）",
  "ファイオス", "エレノア（白猫プロジェクト）", "闇の王", "シロー", "サヤ", "ジン（白猫プロジェクト）",
  "イクシア", "クロカ", "シエラ（白猫プロジェクト）", "ティナ（白猫プロジェクト）", "ルウシェ", "シャルロット",
  "ジュダ", "アイシャ（白猫プロジェクト）", "セツナ", "トワ（白猫プロジェクト）", "ルカ（白猫プロジェクト）", "レイン（白猫プロジェクト）",
  "ノア（白猫プロジェクト）", "ディラン", "ヨナ（白猫プロジェクト）", "キアラ", "リルテット", "フェネッカ",
  "コルネ", "テス（ラスト・オブ・アス）", "トミー・ミラー", "マーリーン", "ビル（ラスト・オブ・アス）", "ヘンリー（ラスト・オブ・アス）",
  "サム（ラスト・オブ・アス）", "ライリー", "デビッド", "アビー・アンダーソン", "ディーナ", "ジェシー（ラスト・オブ・アス）",
  "レブ", "ヤーラ", "オーウェン（ラスト・オブ・アス）", "メル（ラスト・オブ・アス）", "ノラ", "境井正",
  "まめっち", "めめっち", "くちぱっち", "ふらわっち", "ござるっち", "みみっち",
  "いちごっち", "ラブリっち", "メロディっち", "ゆめみっち", "キラリっち", "もりりっち",
  "くろまめっち", "ちゃまめっち", "しましまっち", "まきこ", "スペイシーっち", "ひめスペっち",
  "みらいっち", "マニー", "アイザック・ディクソン", "境井仁", "志村", "ゆな",
  "たか", "政子", "石川先生", "竜三", "典雄", "安達晴信",
  "コトゥン・ハーン", "ハーンの側近", "安達家の侍", "百合", "巴", "鑓川の僧兵",
  "堅二", "万蔵", "浮世草の琵琶法師", "ディクシーコング", "クランキーコング", "ファンキーコング",
  "ディンキーコング", "チャンキーコング", "タイニーコング", "ランキーコング", "キングクルール", "クイーンB",
  "クラッシャ", "キャプテンクルール", "バロンクルール", "キャンディーコング", "スワンキーコング", "スクイッター",
  "ランビ", "エクスプレッソ", "スコークス", "アムロ・レイ", "シャア・アズナブル", "カミーユ・ビダン",
  "ジュドー・アーシタ", "ハマーン・カーン", "パプテマス・シロッコ", "クワトロ・バジーナ", "バナージ・リンクス", "フル・フロンタル",
  "刹那・F・セイエイ", "ロックオン・ストラトス", "アレルヤ・ハプティズム", "ティエリア・アーデ", "キラ・ヤマト", "アスラン・ザラ",
  "ラクス・クライン", "シン・アスカ", "ルナマリア・ホーク", "スレッタ・マーキュリー", "ミオリネ・レンブラン", "ヒイロ・ユイ",
  "ドモン・カッシュ", "ガロード・ラン", "オルガ・イツカ", "マクギリス・ファリド", "カミキ・セカイ", "アリス（シノアリス）",
  "スノウホワイト", "赤ずきん", "シンデレラ（シノアリス）", "かぐや姫（シノアリス）", "いばら姫（シノアリス）", "人魚姫",
  "ピノキオ", "グレーテル", "三匹の子豚", "ドロシー（シノアリス）", "くるみ割り人形", "ラプンツェル（シノアリス）",
  "ハーメルン", "マッチ売りの少女", "アラジン（シノアリス）", "シェヘラザード（シノアリス）", "ラオウ（シノアリス）", "ヨクボウ",
  "ギシン", "アンキ", "狼（隻狼）", "九郎", "葦名弦一郎", "葦名一心",
  "エマ（SEKIRO）", "仏師", "梟（SEKIRO）", "まぼろしお蝶", "破戒僧（SEKIRO）", "見る猿・聞く猿・言う猿",
  "宮の破戒僧", "桜竜", "鬼形部", "火牛", "うわばみの重蔵", "孤影衆",
  "七本槍・山内式部利勝", "甲冑武者", "道順", "インクリング", "オクトリング", "アオリ",
  "ホタル", "ヒメ", "イイダ", "フウカ", "ウツホ", "マンタロー",
  "ジャッジくん", "コジャッジくん", "シオカラーズ", "テンタクルズ", "すりみ連合", "アタリメ司令",
  "タコワサ将軍", "DJタコワサ将軍", "クマサン", "ダウニー", "ブキチ", "パル子",
  "3号（スプラトゥーン）", "8号（スプラトゥーン）", "4号（スプラトゥーン）", "コジャケ", "茅森月歌", "和泉ユキ",
  "逢川めぐみ", "東城つかさ", "朝倉可憐", "國見タマ", "蒼井えりか", "水瀬いちご",
  "水瀬すもも", "樋口聖華", "柊木梢", "山脇・ボン・イヴァール", "桜庭星羅", "天音巫呼",
  "豊後弥生", "白河ユイナ", "月城最中", "桐生美也", "菅原千恵", "小笠原緋雨",
  "蔵里見", "二階堂三郷", "石井色葉", "命吹雪", "室伏理沙", "伊達朱里",
  "瑞原あいな", "丸山奏多", "柳美音", "李映夏", "アイリーン・レドメイン", "ヴリティカ・バラクリシュナン",
  "マリア・デ・アンジェリス", "シャルロッタ・スコポフスカヤ", "キャロル・リーパー", "松岡チロル", "華村詩紀", "佐月マリ",
  "黒沢真希", "夏目祈", "神崎アーデルハイド", "七瀬七海", "ぷに神", "ぷに神・祝",
  "ぷに神（天真式）", "ぷに難陀竜王", "闇輪廻", "覇王輪廻", "暴走アマテラス", "月天姫ツクヨミ",
  "織姫ツクヨミ", "花さか丸", "ぷに黒鬼", "ぷに椿姫", "ぷに母ちゃん", "河童ちゃん",
  "魔人バンバラヤー", "聖霊バンバラヤー", "邪神カチカチ", "鬼王・羅仙", "闇エンマ", "夜叉エンマ",
  "覇王・紫炎", "暴走不動明王", "不動明王・界", "蒼翼将ラン", "碧角将ギュウマ", "黄牙将コジン",
  "紫角将カイチ", "コナー", "マーカス（Detroit: Become Human）", "カーラ", "ハンク・アンダーソン", "ノース",
  "ジョッシュ", "サイモン（Detroit: Become Human）", "ルーサー", "アリス（Detroit: Become Human）", "トッド・ウィリアムズ", "カムスキー",
  "アマンダ（Detroit: Become Human）", "ギャビン・リード", "パーキンス（Detroit: Become Human）", "ローズ・チャップマン", "アダム・チャップマン", "ラルフ（Detroit: Become Human）",
  "ジェリー（Detroit: Become Human）", "カール・マンフレッド", "レオ・マンフレッド", "クロエ（Detroit: Become Human）", "ダニエル（Detroit: Become Human）", "トレイシー（Detroit: Become Human）",
  "スモウ（Detroit: Become Human）", "RK900", "山田一郎", "山田二郎", "山田三郎", "碧棺左馬刻",
  "入間銃兎", "毒島メイソン理鶯", "飴村乱数", "夢野幻太郎", "有栖川帝統", "神宮寺寂雷",
  "伊弉冉一二三", "観音坂独歩", "白膠木簓", "躑躅森盧笙", "天谷奴零", "波羅夷空却",
  "四十物十四", "天国獄", "東方天乙統女", "勘解由小路無花果", "碧棺合歓", "邪答院仄仄",
  "五十里蘭丸", "堂庵和聖", "氷鷹北斗", "明星スバル", "遊木真", "衣更真緒",
  "天祥院英智", "日々樹渉", "姫宮桃李", "伏見弓弦", "守沢千秋", "深海奏汰",
  "南雲鉄虎", "高峯翠", "仙石忍", "朔間零", "羽風薫", "大神晃牙",
  "乙狩アドニス", "仁兎なずな", "紫之創", "真白友也", "天満光", "蓮巳敬人",
  "鬼龍紅郎", "神崎颯馬", "月永レオ", "瀬名泉", "朔間凛月", "鳴上嵐",
  "朱桜司", "逆先夏目", "青葉つむぎ", "春川宙", "三毛縞斑", "乱凪砂",
  "巴日和", "七種茨", "漣ジュン", "天城一彩", "白鳥藍良", "礼瀬マヨイ",
  "風早巽", "天城燐音", "HiMERU", "桜河こはく", "椎名ニキ", "九尾の狐",
  "佐賀美陣", "椚章臣", "リドル・ローズハート", "エース・トラッポラ", "デュース・スペード", "トレイ・クローバー",
  "ケイト・ダイヤモンド", "レオナ・キングスカラー", "ジャック・ハウル", "ラギー・ブッチ", "アズール・アーシェングロット", "ジェイド・リーチ",
  "フロイド・リーチ", "カリム・アルアジーム", "ジャミル・バイパー", "ヴィル・シェーンハイト", "エペル・フェルミエ", "ルーク・ハント",
  "イデア・シュラウド", "オルト・シュラウド", "マレウス・ドラコニア", "リリア・ヴァンルージュ", "シルバー（ツイステッドワンダーランド）", "セベク・ジグボルト",
  "ディア・クロウリー", "デイヴィス・クルーウェル", "モーゼズ・トレイン", "アシュトン・バルガス", "サム（ツイステッドワンダーランド）", "パックマン",
  "ミズ・パックマン", "パックマンJr.", "ベイビー・パックマン", "ブリンキー", "ピンキー（パックマン）", "インキー",
  "クライド", "スー", "ファンキー（パックマン）", "スパーキー（パックマン）", "バトルロイヤルパックマン", "パックデビル",
  "パックマム", "トックマン", "ギャラクシアン", "ギャラガ", "キングゴースト", "タイムマン",
  "成歩堂龍一", "御剣怜侍", "綾里真宵", "綾里千尋", "綾里春美", "糸鋸圭介",
  "狩魔豪", "狩魔冥", "矢張政志", "ゴドー", "王泥喜法介", "希月心音",
  "牙琉響也", "夕神迅", "番轟三", "成歩堂みぬき", "宝月茜", "裁判長",
  "或真敷バラン", "レイファ・パドマ・クライン", "ナユタ・サードマディ", "亜双義一真", "御琴羽寿沙都", "シャーロック・ホームズ（大逆転裁判）",
  "アイリス・ワトソン", "バロック・バンジークス", "ジーナ・レストレード", "ベンジャミン・ドビンボー", "マキシミリアン・ギャラクティカ", "ネク",
  "シキ", "ビイト", "ヨシュア（すばらしきこのせかい）", "ライム（すばらしきこのせかい）", "ハネコマ", "ミナミモト",
  "カリヤ", "ヤシロ", "キタニジ", "コニシ", "ショウカ", "リンドウ",
  "フレット", "ナギ（すばらしきこのせかい）", "ミナミモト・ショウ", "カノン（すばらしきこのせかい）", "ススキチ", "ツグミ",
  "ココ（すばらしきこのせかい）", "狂ったミタ", "ちびミタ", "ショートヘアのミタ", "親切なミタ", "キャッピー",
  "小さなミタ", "ダミー", "ゴーストミタ", "眠いミタ", "2次元のミタ", "ミラ（ミサイド）",
  "醜いミタ", "コアミタ", "くにお", "りき", "しんじ", "みすず（くにおくん）",
  "さぶ", "やまだ（くにおくん）", "はせべ", "もりもと", "ごだい", "ごうだ",
  "ごうけつ", "たいら", "にしむら（くにおくん）", "さおとめ", "まみ", "ひろし（くにおくん）",
  "かみじょう", "やまもと（くにおくん）", "とうどう", "りゅういち", "りゅうじ", "きのした",
  "くまだ", "鬼塚崇", "獅堂光", "龍咲海", "鳳凰寺風", "モコナ",
  "クレフ（魔法騎士レイアース）", "フェリオ（魔法騎士レイアース）", "プレセア", "エメロード姫", "ザガート", "アルシオーネ",
  "アスコット", "カルディナ", "ランティス", "イーグル・ビジョン", "ジェオ・メトロ", "ゼータ",
  "タトラ", "猪股大喜", "鹿野千夏", "蝶野雛", "笠原匡", "針生健吾",
  "守屋菖蒲", "遊佐将十郎", "兵藤将太", "岸祥一郎", "鹿野千春", "鹿野千景",
  "猪股咲季", "猪股大貴", "蝶野雛の祖母", "グロス", "トルネス", "レヴィ・ローズクォーツ",
  "アリサ・ミハイロヴナ・九条", "久世政近", "周防有希", "君嶋綾乃", "更科茅咲", "宮前乃々亜",
  "谷山沙也加", "更科瑠夏", "九条千里", "久世朝風", "セルカ・ツーベルク", "デュソルバート",
  "レンリ", "シェータ", "イスカーン", "ゼクシード", "フレニーカ", "兎沢深澄",
  "若月ニコ", "乙木守仁", "風祭監志", "真神圭護", "霧生見晴", "清宮天流",
  "宮尾音夢", "真桑悠里", "伊武荊", "黒和小麦", "神社みつば", "藤木累",
  "真神大我", "清宮涼華", "小式", "次萩不乱", "ウルフ", "デスメタル",
  "ジキル", "ウォーロック", "トリコ", "ココ（トリコ）", "サニー（トリコ）", "ゼブラ（トリコ）",
  "リン（トリコ）", "マンサム", "茂松", "鉄平（トリコ）", "次郎", "節乃",
  "与作", "一龍", "次郎坊（トリコ）", "ミドラ", "アルファロ", "スタージュン",
  "グリンパーチ", "トミーロッド", "バリーガモン", "ヤニねこ", "イモねこ", "オサねこ",
  "キモねこ（ヤニねこ）", "クソねこ", "ケツねこ", "サメねこ", "タバねこ", "アグモン",
  "グレイモン", "メタルグレイモン", "ウォーグレイモン", "ガブモン", "ガルルモン", "ワーガルルモン",
  "メタルガルルモン", "ピヨモン", "バードラモン", "ガルダモン", "テントモン", "アトラーカブテリモン",
  "ヘラクルカブテリモン", "パルモン", "トゲモン", "リリモン", "ゴマモン", "イッカクモン",
  "ズドモン", "パタモン", "エンジェモン", "ホーリーエンジェモン", "テイルモン", "エンジェウーモン",
  "オメガモン", "インペリアルドラモン", "デュークモン", "アルフォースブイドラモン", "シャイングレイモン", "オメガシャウトモン",
  "ガンマモン", "酒寄彩葉", "かぐや（超かぐや姫！）", "八千代", "月見ヤチヨ", "帝アキラ",
  "駒沢雷", "綾紬芦花", "涼宮ハルヒ", "キョン", "長門有希", "朝比奈みくる",
  "古泉一樹", "朝倉涼子", "鶴屋さん", "谷口", "国木田", "キョンの妹",
  "シャミセン", "立華かなで", "日向秀樹", "ユイ（Angel Beats!）", "岩沢雅美", "ひさ子",
  "入江みゆき", "関根しおり", "椎名", "藤巻", "大山", "松下",
  "TK", "高松", "真奥貞夫", "遊佐恵美", "芦屋四郎", "漆原半蔵",
  "佐々木千穂", "鎌月鈴乃", "アラス・ラムス", "アシエス・アーラ", "アムニス", "オルバ・メイヤー",
  "エメラダ・エトゥーヴァ", "アルバート・エンデ", "紬凛太郎", "和栗薫子", "宇佐美翔平", "依田絢斗",
  "夏沢朔", "保科昴", "沢渡海莉", "美山玲奈", "紬杏子", "紬京介",
  "アインズ・ウール・ゴウン", "アルベド（オーバーロード）", "シャルティア・ブラッドフォールン", "アウラ・ベラ・フィオーラ", "マーレ・ベロ・フィオーレ", "デミウルゴス（オーバーロード）",
  "コキュートス（オーバーロード）", "セバス・チャン", "ナーベラル・ガンマ", "シズ・デルタ", "ソリュシャン・イプシロン", "エントマ・ヴァシリッサ・ゼータ",
  "ユリ・アルファ", "ルプスレギナ・ベータ", "ガルガンチュア", "パンドラズ・アクター", "ヴィクティム", "ペストーニャ",
  "ニグレド", "ラナー・ティエール・シャルドロン・ライル・ヴァイセルフ", "クライム", "ブレイン・アングラウス", "ガゼフ・ストロノーフ", "イビルアイ",
  "モモン", "ジルクニフ・ルーン・ファーロード・エル＝ニクス", "フールーダ・パラダイン", "リク・アガネイア", "ツアー", "番外席次",
  "スレイン法国の漆黒聖典", "ヴィーシャ", "エーリッヒ・フォン・レルゲン", "マテウス・ヨハン・ヴァイス", "ケーニッヒ", "ノイマン",
  "ハンス・フォン・ゼートゥーア", "クルト・フォン・ルーデルドルフ", "アンソン・スー", "メアリー・スー", "ウィリアム・ダグラス・ドレイク", "セヴラン・ビアント",
  "イーレン・シュワルツコフ", "アーデルハイト・フォン・シューゲル", "オリヤ・ゲンリホフ", "ロメール", "ピエール・ミシェル・ド・ルーゴ", "存在X",
  "勝生勇利", "ヴィクトル・ニキフォロフ", "ユーリ・プリセツキー", "クリストフ・ジャコメッティ", "ピチット・チュラノン", "オタベック・アルティン",
  "ジャン・ジャック・ルロワ", "ミケーレ・クリスピーノ", "サーラ・クリスピーノ", "エミル・ネコラ", "ギオルギー・ポポーヴィッチ", "レオ・デ・ラ・イグレシア",
  "グァンホン・ジー", "イ・スンギル", "南健次郎", "スン・ルー", "リリア・バラノフスカヤ", "ヤコフ・フェルツマン",
  "ミナコ", "マッカチン", "マリア・プリセツキー", "カタリナ・クラエス", "ジオルド・スティアート", "キース・クラエス",
  "アラン・スティアート", "ニコル・アスカルト", "メアリ・ハント", "ソフィア・アスカルト", "マリア・キャンベル", "シリウス・ディーク",
  "アン・シェリー", "ジェフリー・スティアート", "イアン・スティアート", "スザンナ・ランドール", "セリーナ・バーグ", "ルーファス・ブロード",
  "ジオルドの母", "カタリナの母", "トム", "保登心愛", "香風智乃", "天々座理世",
  "宇治松千夜", "桐間紗路", "条河麻耶", "奈津恵", "青山ブルーマウンテン", "保登モカ",
  "香風タカヒロ", "ティッピー", "千夜の祖母", "真手凛", "神沙映月", "神沙夏明",
  "風衣葉冬優", "レイ", "カノ", "杏", "なっちゃん", "ミキ",
  "保登ちよこ", "田沼翼", "白銀父", "四宮雲鷹", "四宮黄光", "四宮青龍",
  "四宮雁庵", "四条眞妃", "風野", "荻野コウ", "龍珠桃", "紀かれん",
  "巨瀬エリカ", "白銀の母", "四宮名夜竹", "ナレーション", "桜木カナ", "越谷仁美",
  "重本浩司", "二子山和央", "翠川楓", "土刃メイ", "古賀圭", "槇野あかね",
  "葵リリー", "麻生美弥子", "銀次ハナ", "アスト（株式会社マジルミエ）", "ナナ（株式会社マジルミエ）", "神田",
  "五条（株式会社マジルミエ）", "魔法少女協会の関係者", "ルルーシュ・ランペルージ", "枢木スザク", "C.C.", "紅月カレン",
  "ナナリー・ランペルージ", "ロロ・ランペルージ", "シャーリー・フェネット", "ミレイ・アッシュフォード", "リヴァル・カルデモンド", "ニーナ・アインシュタイン",
  "ジェレミア・ゴットバルト", "ヴィレッタ・ヌゥ", "扇要", "玉城真一郎", "藤堂鏡志朗", "ディートハルト・リート",
  "ラクシャータ・チャウラー", "篠崎咲世子", "ユーフェミア・リ・ブリタニア", "コーネリア・リ・ブリタニア", "シュナイゼル・エル・ブリタニア", "ギルフォード",
  "ダールトン", "V.V.", "マオ（コードギアス 反逆のルルーシュ）", "黎星刻", "ジノ・ヴァインベルグ", "アーニャ・アールストレイム",
  "ルキアーノ・ブラッドリー", "ビスマルク・ヴァルトシュタイン", "マリアンヌ・ヴィ・ブリタニア", "シャルル・ジ・ブリタニア", "皇神楽耶", "バカ",
  "ヲタ", "ロボ（女子高生の無駄づかい）", "ロリ", "ヤマイ", "マジメ", "マジョ",
  "リリィ（女子高生の無駄づかい）", "ワセダ", "USB", "コハク（女子高生の無駄づかい）", "ヒメ（女子高生の無駄づかい）", "シーキョン",
  "ぴーなっつP", "クリス・レッドフィールド", "ジル・バレンタイン", "レオン・S・ケネディ", "クレア・レッドフィールド", "アルバート・ウェスカー",
  "エイダ・ウォン", "レベッカ・チェンバース", "バリー・バートン", "ジェイク・ミューラー", "シェリー・バーキン", "ヘレナ・ハーパー",
  "ピアーズ・ニヴァンス", "ルイス・セラ", "アシュリー・グラハム", "イーサン・ウィンターズ", "ミア・ウィンターズ", "ネメシス（バイオハザード）",
  "ウィリアム・バーキン", "ジェームス・マーカス", "シェバ・アロマー", "カルロス・オリヴェイラ", "ミハイル・ヴィクトール", "ニコライ・ジノビエフ",
  "ブラッド・ヴィッカーズ", "エンリコ・マリーニ", "リチャード・エイケン", "ブライアン・アイアンズ", "アネット・バーキン", "ハンク（バイオハザード）",
  "アレクシア・アシュフォード", "オズムンド・サドラー", "ラモン・サラザール", "ジャック・ベイカー", "マルガレット・ベイカー", "ルーカス・ベイカー",
  "ゾイ・ベイカー", "エヴリン", "マザー・ミランダ", "ビリー・コーエン", "アルフレッド・アシュフォード", "ロバート・ケンド",
  "ベン・ベルトリッチ", "ジョセフ・フロスト", "フォレスト・スペイヤー", "ケネス・J・サリバン", "マービン・ブラナー", "ジャック・クラウザー",
  "カール・ハイゼンベルク", "オルチーナ・ドミトレスク", "ベネビエント", "サルヴァトーレ・モロー", "ドナ・ベネビエント", "モイラ・バートン",
  "ナタリア・コルダ", "デレク・C・シモンズ", "カーラ・ラダメス", "ジョシュ・ストーン", "ウスタナク", "ロックマン",
  "ロール（ロックマン）", "ライト博士", "ワイリー博士", "ブルース", "フォルテ（ロックマン）", "ラッシュ",
  "カットマン", "ガッツマン", "アイスマン", "ボムマン", "ファイヤーマン", "エレキマン",
  "メタルマン", "エアーマン", "バブルマン", "クイックマン", "クラッシュマン（ロックマン）", "フラッシュマン",
  "ヒートマン", "テイルス", "ナックルズ", "エミー・ローズ", "シャドウ・ザ・ヘッジホッグ", "ルージュ・ザ・バット",
  "シルバー・ザ・ヘッジホッグ", "ブレイズ・ザ・キャット", "クリーム・ザ・ラビット", "ビッグ・ザ・キャット", "ベクター・ザ・クロコダイル", "エスピオ・ザ・カメレオン",
  "チャーミー・ビー", "ジェット・ザ・ホーク", "ウェーブ・ザ・スワロー", "ストーム・ザ・アルバトロス", "メタルソニック", "エッグマン",
  "オーボット", "キューボット", "キャプテン・ファルコン", "サムライゴロー", "ドクター・スチュワート", "ピコ",
  "ジョディ・サマー", "マイティ・ガゼル", "ミスターEAD", "オクトマン", "ドクター・クラッシュ", "ビリー（F-ZERO）",
  "ブラッド・ファルコン", "ブラックシャドー", "ジェームズ・マクラウド", "ジャック・レビン", "ケイト・アーレン", "ビーストマン",
  "スーパーアロー", "ゾーダ", "アントニオ・ガスター", "ミシェル・チェーン", "フォックス・マクラウド", "ファルコ・ランバルディ",
  "ペッピー・ヘア", "スリッピー・トード", "クリスタル（スターフォックス）", "ウルフ・オドネル", "レオン・ポワルスキー", "パンサー・カルロッソ",
  "ピグマ・デンガー", "アンドルフ", "アンドリュー・オイッコニー", "ジェームズ・マクラウド（スターフォックス）", "ジェネラル・ペッパー", "ビル・グレイ",
  "キャット・モンロー", "ミユ（スターフォックス）", "ロブ64", "ルーシー・ヘア", "ダッシュ・ボウマン", "アパロイドクイーン",
  "黒神めだか", "人吉善吉", "球磨川禊", "阿久根高貴", "雲仙冥利", "喜界島もがな",
  "宗像形", "江迎怒江", "志布志飛沫", "都城王土", "日之影空洞", "不知火半纏",
  "安心院なじみ", "行橋未造", "鶴喰鴎", "黒神真黒", "古賀いたみ", "蝶ヶ崎蛾々丸",
  "鰐塚処理", "獅子目言彦", "結城リト", "ララ・サタリン・デビルーク", "西連寺春菜", "古手川唯",
  "金色の闇", "結城美柑", "ナナ・アスタ・デビルーク", "モモ・ベリア・デビルーク", "御門涼子", "籾岡里紗",
  "沢田未央", "ザスティン", "ペケ", "ギド・ルシオン・デビルーク", "レン・エルシ・ジュエリア", "ルン・エルシ・ジュエリア",
  "天条院沙姫", "九条凛", "ネメシス（ToLOVEる）", "風巻祭里（♂）", "花奏すず", "シロガネ",
  "二ノ曲宗牙", "二ノ曲武牙", "二ノ曲ポ之助", "鳥羽弥生", "月丘ルーシー", "筋森益荒男",
  "人面蜘蛛", "タダレ", "歌川画楽", "オモカゲ", "日喰想介", "とっくり転がし",
  "タヌマロ", "チョッチー", "風巻清弦", "香炉木恋緒", "香炉木獅子丸", "桃太郎（桃太郎電鉄）",
  "夜叉姫", "貧乏神", "ミニボンビー", "キングボンビー", "ナイトメアボンビー", "バクレツボンビー",
  "パーセントボンビー", "マイナ〜スボンビー", "デビルボンビー", "ポコン", "デストロイ号", "織田信長（桃太郎電鉄）",
  "豊臣秀吉（桃太郎電鉄）", "徳川家康（桃太郎電鉄）", "源義経（桃太郎電鉄）", "武田信玄（桃太郎電鉄）", "伊達政宗（桃太郎電鉄）", "西郷隆盛",
  "メグ（メグとばけもの）", "ロイ（メグとばけもの）", "伊落マリー", "羽川ハスミ", "桐藤ナギサ", "百合園セイア",
  "生塩ノア", "一之瀬アスナ", "角楯カリン", "室笠アカネ", "飛鳥馬トキ", "白石ウタハ",
  "猫塚ヒビキ", "才羽ミドリ", "才羽モモイ", "花岡ユズ", "天童アリス", "棗イロハ",
  "歌住サクラコ", "蒼森ミネ", "伊原木ヨシミ", "春日ツバキ", "近衛ミナ", "仲正イチカ",
  "朝顔ハナエ", "静山マシロ", "円堂シミコ", "戒野ミサキ", "秤アツコ", "槌永ヒヨリ",
  "狐坂ワカモ", "愛清フウカ", "明星ヒマリ", "調月リオ", "和楽チセ", "錠前サオリ",
  "栗村アイリ", "和泉元エイミ", "黒舘ハルナ", "獅子堂イズミ", "鰐渕アカリ", "赤司ジュンコ",
  "氷室セナ", "橘ヒカリ", "橘ノゾミ", "尾刃カンナ", "鬼怒川カスミ", "水羽ミモリ",
  "柚鳥ナツ", "大野ツクヨ", "月雪ミヤコ", "風倉モエ", "空井サキ", "音瀬コタマ",
  "七神リン", "御稜ナグサ", "里浜ウミカ", "白尾エリ", "旗見エリカ", "天神山オトギ",
  "勇美カエデ", "中務キリノ", "由良木モモカ", "岩櫃アユム", "不知火カヤ", "羽沼マコト",
  "元宮チアキ", "京極サツキ", "竜華キサキ", "春原ココナ", "薬子サヤ", "春原シュン",
  "朱城ルミ", "鹿山レイジョ", "若狭フユ", "桜井ミヨ", "ホシグマ", "エクシア（アークナイツ）",
  "イフリータ", "サリア（アークナイツ）", "シージ", "スルト（アークナイツ）", "テンニンカ", "ムリナール",
  "オーキッド", "アーミヤ", "ケルシー", "チェン（アークナイツ）", "テキサス", "ブレイズ（アークナイツ）",
  "スカジ", "ラップランド", "W（アークナイツ）", "アンジェリーナ", "ドーベルマン", "ロスモンティス",
  "ワンダ（ワンダと巨像）", "モノ（ワンダと巨像）", "アグロ", "ドルミン", "エモン", "奥村燐",
  "奥村雪男", "杜山しえみ", "勝呂竜士", "志摩廉造", "三輪子猫丸", "神木出雲",
  "クロ（青の祓魔師）", "メフィスト・フェレス", "霧隠シュラ", "アーサー・オーギュスト・エンジェル", "ルシフェル（青の祓魔師）", "サタン（青の祓魔師）",
  "アマイモン", "イゴール・ネイガウス", "宝生蝮", "宝生蟒", "宝生錦", "神木玉雲",
  "志摩柔造", "志摩金造", "志摩八百造", "志摩剛造", "ライトニング（青の祓魔師）", "オセオラ・レッドアーム",
  "リック・リン", "藤堂三郎太", "ユーリ・エギン", "エギン家の関係者", "羽鳥チセ", "エリアス・エインズワース",
  "ルツ", "シルキー", "アンジェリカ・バーレイ", "リンデル", "カルタフィルス", "ステラ・バークレム",
  "アリス・スウェーン", "ミハイル・レンフレッド", "サイモン・カラム", "ネヴィン", "ティターニア", "オベロン（魔法使いの嫁）",
  "ゾーイ・アイビー", "フィロメラ・サージェント", "ヴェロニカ・リッケンバッカー", "アイザック・ファウラー", "ゾーイの父", "エヴァ・ヘインズ",
  "ラハブ", "モリガン（魔法使いの嫁）", "ナイアス", "エインセル", "セス・ノエル", "柊うてな",
  "阿良河キウィ", "杜乃こりす", "花菱はるか", "天川薫子", "阿古屋真珠", "ロコムジカ",
  "ルベルブルーメ", "ヴェナリータ", "シスタギガント", "ロードエノルメ", "マジアベーゼ", "レオパルト",
  "ネロアリス", "マジアアズール", "マジアサルファ", "マジアマゼンタ", "マジアマジック", "殺せんせー",
  "潮田渚", "赤羽業", "茅野カエデ", "イリーナ・イェラビッチ", "前原陽斗", "岡野ひなた",
  "神崎有希子", "奥田愛美", "速水凛香", "寺坂竜馬", "杉野友人", "中村莉桜",
  "片岡メグ", "堀部糸成", "浅野學峯", "柳沢誇太郎", "セバスチャン・ミカエリス", "シエル・ファントムハイヴ",
  "グレル・サトクリフ", "葬儀屋", "エリザベス・ミッドフォード", "劉", "藍猫", "バルドロイ",
  "フィニアン", "タナカ（黒執事）", "スネーク", "エリック・スリングビー", "アラン・ハンフリーズ", "ロナルド・ノックス",
  "ウィリアム・T・スピアーズ", "アグニ（黒執事）", "ソーマ・アスマン・カダール", "チャールズ・グレイ", "チャールズ・フィップス", "ヴィンセント・ファントムハイヴ",
  "レイチェル・ファントムハイヴ", "クローディア・ファントムハイヴ", "ディーデリヒ", "ジョーカー（黒執事）", "ビースト（黒執事）", "ドール",
  "ピーター（黒執事）", "ウェンディ（黒執事）", "リアン・ストーカー", "ヴォルフラム・ゲルツ", "相沢智", "久保田淳一郎",
  "群堂みすず", "キャロル・オールストン", "御崎光助", "田辺達巳", "相沢五郎", "相沢あけみ",
  "久保田の母", "キャロルの母", "御崎の母", "群堂の父", "群堂の母", "空（ノーゲーム・ノーライフ）",
  "白（ノーゲーム・ノーライフ）", "ステファニー・ドーラ", "ジブリール", "初瀬いづな", "初瀬いの", "クラミー・ツェル",
  "フィール・ニルヴァレン", "テト（ノーゲーム・ノーライフ）", "アズリール", "アルトシュ", "コローネ・ドーラ", "ラフィール",
  "エルキア国王", "巫女（ノーゲーム・ノーライフ）", "シンク・ニルヴァレン", "エミール・エルマン", "ユーイン・エッジバーグ", "ジョージ・グルーマン",
  "マーサ・マリオット", "デミトリアス・デズモンド", "マシュー・マクマホン", "ビリー・スクワイア", "キース・ケプラー", "デズモンド家の執事",
  "シャロン（スパイファミリー）", "北条時行", "諏訪頼重", "雫（逃げ上手の若君）", "亜也子", "風間玄蕃",
  "吹雪（逃げ上手の若君）", "諏訪時継", "北条高時", "足利尊氏", "足利直義", "小笠原貞宗",
  "市河助房", "海野幸康", "桃井直常", "今川範満", "夜守コウ", "七草ナズナ",
  "朝井アキラ", "橘セリ", "夕真昼", "鶯餡子", "平田ニコ", "本田カブラ",
  "目代キョウコ", "小繁縷ミドリ", "明星ハツカ", "菊池ススキ", "白河清澄", "七草ハル",
  "岡部倫太郎", "牧瀬紅莉栖", "椎名まゆり", "橋田至", "阿万音鈴羽", "漆原るか",
  "フェイリス・ニャンニャン", "桐生萌郁", "天王寺裕吾", "天王寺綯", "ジョン・タイター", "中鉢博士",
  "比屋定真帆", "阿万音由季", "椎名かがり", "レスキネン教授", "結束いのり", "明浦路司",
  "狼嵜光", "夜鷹純", "三家田涼佳", "大和絵馬", "那智鞠緒", "鹿本すず",
  "岡崎いるか", "結束実叶", "明浦路高峰", "狼嵜実", "夜鷹さくら", "八木夕凪",
  "魚淵翔", "瀬古間りお", "家根みなみ", "日向翔陽", "影山飛雄", "月島蛍",
  "山口忠", "西谷夕", "田中龍之介", "東峰旭", "澤村大地", "菅原孝支",
  "縁下力", "木下久志", "成田一仁", "清水潔子", "谷地仁花", "烏養繋心",
  "武田一鉄", "及川徹", "岩泉一", "国見英", "金田一勇太郎", "牛島若利",
  "天童覚", "五色工", "白布賢二郎", "大平獅音", "山形隼人", "黒子テツヤ",
  "火神大我", "相田リコ", "日向順平", "伊月俊", "小金井慎二", "水戸部凛之助",
  "土田聡史", "降旗光樹", "河原浩一", "福田寛", "黄瀬涼太", "緑間真太郎",
  "青峰大輝", "紫原敦", "赤司征十郎", "桃井さつき", "笠松幸男", "森山由孝",
  "早川充洋", "高尾和成", "今吉翔一", "桜井良", "若松孝輔", "諏佐佳典",
  "氷室辰也", "岡村建一", "劉偉", "福井健介", "実渕玲央", "葉山小太郎",
  "根武谷永吉", "黛千尋", "虹村修造", "花宮真", "木吉鉄平", "桜木花道",
  "流川楓", "赤木剛憲", "三井寿", "宮城リョータ", "赤木晴子", "井上彩子",
  "安西光義", "魚住純", "仙道彰", "藤真健司", "花形透", "牧紳一",
  "清田信長", "神宗一郎", "河田雅史", "越前リョーマ", "手塚国光", "不二周助",
  "菊丸英二", "大石秀一郎", "乾貞治", "河村隆", "桃城武", "海堂薫",
  "跡部景吾", "忍足侑士", "向日岳人", "宍戸亮", "芥川慈郎", "樺地崇弘",
  "日吉若", "幸村精市", "真田弦一郎", "柳蓮二", "丸井ブン太", "ジャッカル桑原",
  "仁王雅治", "柳生比呂士", "切原赤也", "白石蔵ノ介", "幕之内一歩", "宮田一郎",
  "鷹村守", "木村達也", "青木勝", "板垣学", "鴨川源二", "八木晴彦",
  "藤井稔", "間柴了", "千堂武士", "伊達英二", "ヴォルグ・ザンギエフ", "リカルド・マルティネス",
  "間柴久美", "幕之内寛子", "山田直道", "沢村竜平", "丸尾栄一郎", "鷹崎奈津",
  "江川逞", "深沢諭吉", "田島勇樹", "難波江優", "荒谷寛", "岩佐博水",
  "門馬歩夢", "宮川卓也", "清水亜希", "岡田隆行", "青井コーチ", "喜多川海夢",
  "五条新菜", "乾紗寿叶", "乾心寿", "菅谷乃羽", "五条薫", "喜多川宗一郎",
  "伊藤涼香", "黒江雫", "リズ（着せ恋）", "スノーホワイト", "リップル", "ラ・ピュセル",
  "トップスピード", "ルーラ", "スイムスイム", "ミナエル", "ユナエル", "たま（魔法少女育成計画）",
  "ねむりん", "シスターナナ", "ヴェス・ウィンタープリズン", "クラムベリー", "ハードゴア・アリス", "カラミティ・メアリ",
  "マジカロイド44", "ファヴ", "プフレ", "シャドウゲール", "ペチカ", "朝霧彩",
  "奴村露乃", "雫芽さりな", "滝口あさひ", "穴沢虹海", "安堂瑠衣", "両角美晴",
  "潮井静香", "環なな", "要友", "荒井きよはる", "雨谷小雨", "サイト管理人",
  "潔世一", "蜂楽廻", "國神錬介", "千切豹馬", "我牙丸吟", "雷市陣吾",
  "久遠渉", "成早朝日", "今村遊大", "伊右衛門送人", "絵心甚八", "糸師凛",
  "糸師冴", "凪誠士郎", "御影玲王", "剣城斬鉄", "馬狼照英", "蟻生十兵衛",
  "時光青志", "雪宮剣優", "乙夜影汰", "烏旅人", "氷織羊", "七星虹郎",
  "黒名蘭世", "清羅刃", "マッシュ・バーンデッド", "フィン・エイムズ", "ランス・クラウン", "ドット・バレット",
  "レモン・アーヴィン", "レイン・エイムズ", "カルド・ゲヘナ", "アベル・ウォーカー", "アビス・レイザー", "マーガレット・マカロン",
  "ウォールバーグ・バイガン", "イノセント・ゼロ", "セル・ウォー", "ドゥウム", "エピデム", "デリザスタ",
  "ファーミン", "アインツィヒ", "ニルヴァレン家の関係者", "アヴァント・ヘルミナ", "プラム", "デイビッド・マルティネス",
  "ルーシー（サイバーパンク エッジランナーズ）", "レベッカ（サイバーパンク エッジランナーズ）", "メイン", "ドリオ", "ピラル", "キーウィ",
  "ファラデー", "グロリア・マルティネス", "リパードク", "サーシャ・ヤコブス", "タナカ（サイバーパンク エッジランナーズ）", "マテオ（サイバーパンク エッジランナーズ）",
  "ジミー・クロサキ", "アダム・スマッシャー", "マルティネス先生", "マイク（サイバーパンク エッジランナーズ）", "マックス（サイバーパンク エッジランナーズ）", "トンプソン",
  "錦木千束", "井ノ上たきな", "中原ミズキ", "クルミ", "ミカ（リコリス・リコイル）", "春川フキ",
  "乙女サクラ", "楠木", "真島（リコリス・リコイル）", "ロボ太", "姫蒲", "吉松シンジ",
  "篠原", "松下（リコリス・リコイル）", "蛍（リコリス・リコイル）", "阿部", "藤沼悟", "雛月加代",
  "片桐愛梨", "八代学", "澤田真", "小林賢也", "杉田広美", "オサム",
  "カズ", "藤沼佐知子", "藤沼悟（幼少期）", "雛月明美", "白鳥潤", "南波六太",
  "南波日々人", "伊東せりか", "真壁ケンジ", "新田零次", "北村絵名", "金子シャロン",
  "ブライアン・ジェイ", "エディ・ジェイ", "ピコ・ノートン", "デニール・ヤング", "吾妻滝生", "紫三世",
  "福田直人", "古谷やすし", "アマンティ・パテル", "ビンス・ボールド", "カルロ・グレコ", "ベティ・レイン",
  "フィリップ・ルイス", "リンダ・クリフ", "マルコム・エルキン", "カナタ・ホシジマ", "アリエス・スプリング", "ザック・ウォーカー",
  "キトリー・ラファエリ", "フニシア・ラファエリ", "ルカ・エスポジト", "シャルス・ラクロワ", "ユンファ・ルー", "ウルガー・ツヴァイク",
  "ポリーナ・リヴィンスカヤ", "ヴィクシア・ヴァーミ", "ゲルト・ツヴァイク", "レイ・ホシジマ", "マルコ・エスポジト", "セイラ・ヴィクシア",
  "ガッツ（ベルセルク）", "グリフィス", "キャスカ", "パック（ベルセルク）", "ファルネーゼ", "セルピコ",
  "シールケ", "イバレラ", "髑髏の騎士", "ゾッド", "ワイアルド", "ロシーヌ",
  "モズグス", "ボイド", "スラン", "ユービック", "コンラッド", "フェムト（ベルセルク）",
  "リッケルト", "エリカ（ベルセルク）", "ガストン", "ジュドー（ベルセルク）", "ピピン", "コルカス",
  "ルカ（ベルセルク）", "ニーナ（ベルセルク）", "アザン", "グルンベルド", "ラクシャス", "ソーニャ（ベルセルク）",
  "ダイバ", "ターパサ", "平沢唯", "秋山澪", "田井中律", "琴吹紬",
  "中野梓", "平沢憂", "真鍋和", "山中さわ子", "鈴木純", "曽我部恵",
  "河口紀美", "平沢家の母", "平沢家の父", "田井中聡", "斎藤菫", "奥田直",
  "猪名寺乱太郎", "摂津のきり丸", "福富しんべヱ", "土井半助", "山田伝蔵", "山田利吉",
  "食堂のおばちゃん", "ヘムヘム", "学園長先生", "ユキ（忍たま乱太郎）", "トモミ", "シゲ",
  "善法寺伊作", "食満留三郎", "潮江文次郎", "中在家長次", "七松小平太", "久々知兵助",
  "尾浜勘右衛門", "不破雷蔵", "鉢屋三郎", "竹谷八左ヱ門", "綾部喜八郎", "田村三木ヱ門",
  "浜守一郎", "雑渡昆奈門", "諸泉尊奈門", "おじゃる丸", "田村カズマ", "アオベエ",
  "キスケ", "アカネ（おじゃる丸）", "子鬼トリオ", "坂田金太郎", "田村愛", "田村マコト",
  "マイク（おじゃる丸）", "オコリン坊", "ニコリン坊", "トミー（おじゃる丸）", "エンマ大王（おじゃる丸）", "貧ちゃん",
  "うすいさちよ", "ケンさん", "乙女先生", "館長さん", "星野（おじゃる丸）", "星野パパ",
  "星野ママ", "金ちゃんのパパ", "ギンコ", "ぬい", "化野", "狩房淡幽",
  "虹郎", "スイ（蟲師）", "ビキ", "イサザ", "ヨキ（蟲師）", "セツ（蟲師）",
  "真火", "みかげ", "カジ", "クマド", "しげ（蟲師）", "トキ（蟲師）",
  "ナギ（蟲師）", "ヨモギ（蟲師）", "ヒヨリ（蟲師）", "百鬼丸", "多宝丸", "醍醐景光",
  "寿海", "縫の方", "琵琶丸", "万代", "鯖目", "九尾の狐（どろろ）",
  "ミドロ号", "陸奥（どろろ）", "兵庫", "イタチ（どろろ）", "助六", "お須志",
  "田之介", "どんぶり長者", "火袋", "しらぬい", "鬼灯", "閻魔大王（鬼灯の冷徹）",
  "シロ（鬼灯の冷徹）", "柿助", "ルリオ", "お香", "唐瓜", "茄子（鬼灯の冷徹）",
  "芥子（鬼灯の冷徹）", "白澤", "桃太郎（鬼灯の冷徹）", "座敷童子（一子）", "座敷童子（二子）", "ピーチ・マキ",
  "檎", "金魚草", "烏頭", "蓬（鬼灯の冷徹）", "ベルゼブブ（鬼灯の冷徹）", "リリス（鬼灯の冷徹）",
  "サタン（鬼灯の冷徹）", "ミキ（鬼灯の冷徹）", "春一", "漢", "奪衣婆", "夜叉一",
  "夜叉次郎", "ゾロリ", "イシシ", "ノシシ", "ゾロリーヌ", "ブルル",
  "コブル", "タイガー", "ミャン王女", "ネリー", "ようかい学校の先生", "ビート（かいけつゾロリ）",
  "アルゼル", "ガオン", "妖怪大王", "閻魔大王（かいけつゾロリ）", "魔法使い（かいけつゾロリ）", "プッペ",
  "ロジャー（かいけつゾロリ）", "ルクト", "シンデレラ（かいけつゾロリ）", "アーサー（かいけつゾロリ）", "エルゼ姫", "ダポン",
  "ゾロンド・ロン", "じーさん（でんぢゃらすじーさん）", "孫（でんぢゃらすじーさん）", "校長（でんぢゃらすじーさん）", "ゲベ", "最強さん",
  "ちゃむらい", "ふとし", "りゅぬぁってゃ", "洋助", "ボンバー井上", "キモイ",
  "火ダルマくん", "神様（でんぢゃらすじーさん）", "悪の組織のボス", "じーさんの父", "じーさんの母", "孫の父",
  "孫の母", "ナレーション（でんぢゃらすじーさん）", "近所の人（でんぢゃらすじーさん）", "木下ベッカム", "山田なおと", "松井ゆみ",
  "渡辺ゴードン", "井上マイケル", "小林エミリー", "岡本ポール", "校長先生（ペンギンの問題）", "担任の先生（ペンギンの問題）",
  "木下ベッカムの父", "木下ベッカムの母", "山田なおとの父", "山田なおとの母", "ペンギン先生", "ブラックベッカム",
  "ゴクオーくん", "ベッカムくん", "ケシカスくん", "マジメくん", "ゾンビーくん", "パスカル先生",
  "レイチェル・ガードナー", "ザック（殺戮の天使）", "ダニー・ディケンズ", "エドワード・メイソン", "キャシー・ウォード", "エイブラハム・グレイ",
  "ジェイコブ・グッドマン", "司波達也", "司波深雪", "千葉エリカ", "西城レオンハルト", "柴田美月",
  "吉田幹比古", "光井ほのか", "北山雫", "七草真由美", "渡辺摩利", "市原鈴音",
  "中条あずさ", "壬生紗耶香", "桐原武明", "十文字克人", "七草香澄", "七草泉美",
  "一条将輝", "吉祥寺真紅郎", "九重八雲", "風間玄信", "藤林響子", "黒羽亜夜子",
  "黒羽文弥", "四葉真夜", "四葉元造", "九島烈", "九島光宣", "桜井水波",
  "アンジェリーナ・クドウ・シールズ", "水篠旬", "向坂雫", "諸菱賢太", "最上真", "白川大虎",
  "後藤清臣", "犬飼晃", "観月絵里", "道門泰星", "馬渕勲", "右京隼人",
  "右京将人", "アダム・ホワイト", "トーマス・アンドレ", "劉志剛", "クリストファー・リード", "ミズア・カナ",
  "ベル（俺だけレベルアップな件）", "イグリット", "タンク（俺だけレベルアップな件）", "キバ（俺だけレベルアップな件）", "鉄（俺だけレベルアップな件）", "影の君主アスボーン",
  "アンタレス（俺だけレベルアップな件）", "カミッシー", "梓川咲太", "桜島麻衣", "古賀朋絵", "双葉理央",
  "牧之原翔子", "豊浜のどか", "梓川花楓", "広川卯月", "赤城郁実", "姫路紗良",
  "美東美織", "ランドセルガール", "梓川父", "梓川母", "南条文香", "上杉風太郎",
  "中野一花", "中野二乃", "中野三玖", "中野四葉", "中野五月", "上杉らいは",
  "中野マルオ", "武田祐輔", "江場", "中野零奈", "前田（五等分の花嫁）", "前田の彼女",
  "上杉勇也", "一ノ瀬四季", "無陀野無人", "皇后崎迅", "屏風ヶ浦帆稀", "矢颪碇",
  "遊摺部従児", "手術岾ロクロ", "漣水鶏", "花魁坂京夜", "桃宮唾切", "桃草蓬",
  "桃寺神門", "桃巌深夜", "桃角桜介", "桃華月詠", "桃屋五月雨", "桃井戸颯",
  "桃太郎機関の隊員", "纏流子", "鬼龍院皐月", "満艦飾マコ", "鮮血", "鬼龍院羅暁",
  "針目縫", "美木杉愛九郎", "猿投山渦", "犬牟田宝火", "蟇郡苛", "蛇崩乃音",
  "満艦飾薔薇蔵", "満艦飾好代", "満艦飾又郎", "黄長瀬紬", "宝多金男", "伊織糸郎",
  "堀北鈴音", "軽井沢恵", "櫛田桔梗", "佐倉愛里", "平田洋介", "須藤健",
  "池寛治", "山内春樹", "坂柳有栖", "葛城康平", "一之瀬帆波", "龍園翔",
  "伊吹澪", "椎名ひより", "神崎隆二", "堀北学", "南雲雅", "橘茜",
  "茶柱佐枝", "星之宮知恵", "七瀬翼", "宝泉和臣", "天沢一夏", "八神拓也",
  "月城常成", "土間うまる", "土間タイヘイ", "海老名菜々", "本場切絵", "橘・シルフィンフォード",
  "本場猛", "橘・アレックス", "金剛ヒカリ", "金剛叶", "宇崎花", "桜井真一",
  "亜細亜実", "榊逸仁", "宇崎月", "宇崎柳", "宇崎桐", "桜井志郎",
  "桜井春子", "宇崎藤生", "和泉紗霧", "和泉正宗", "山田エルフ", "千寿ムラマサ",
  "高砂智恵", "神野めぐみ", "獅堂国光", "神楽坂あやめ", "和泉京香", "山田クリス",
  "堀京子", "宮村伊澄", "石川透", "吉川由紀", "仙石翔", "綾崎レミ",
  "河野桜", "井浦秀", "柳明音", "進藤晃一", "沢田ほのか", "堀百合子",
  "堀京介", "井浦基子", "宮村伊紀", "谷惟之", "善名梨絵", "善名嘉代",
  "山西みどり", "羽場智博", "ルーミア", "大妖精（東方Project）", "レティ・ホワイトロック", "プリズムリバー三姉妹",
  "因幡てゐ", "メディスン・メランコリー", "風見幽香", "小野塚小町", "四季映姫・ヤマザナドゥ", "秋静葉",
  "秋穣子", "鍵山雛", "河城にとり", "犬走椛", "キスメ", "黒谷ヤマメ",
  "水橋パルスィ", "星熊勇儀", "ナズーリン", "多々良小傘", "雲居一輪", "村紗水蜜",
  "寅丸星", "聖白蓮", "姫海棠はたて", "秦こころ", "霍青娥", "宮古芳香",
  "物部布都", "豊聡耳神子", "わかさぎ姫", "赤蛮奇", "今泉影狼", "九十九弁々",
  "九十九八橋", "少名針妙丸", "堀川雷鼓", "清蘭", "鈴瑚", "稀神サグメ",
  "クラウンピース", "エタニティラルバ", "坂田ネムノ", "高麗野あうん", "矢田寺成美", "爾子田里乃",
  "丁礼田舞", "戎瓔花", "牛崎潤美", "庭渡久侘歌", "吉弔八千慧", "杖刀偶磨弓",
  "驪駒早鬼", "豪徳寺ミケ", "山城たかね", "駒草山如", "玉造魅須丸", "飯綱丸龍",
  "天弓千亦", "菅牧典", "孫美天", "三頭慧ノ子", "天火人ちやり", "豫母都日狭美",
  "日白残無", "依神女苑", "依神紫苑", "饕餮尤魔", "リリーホワイト", "サニーミルク",
  "ルナチャイルド", "スターサファイア", "ルナサ・プリズムリバー", "メルラン・プリズムリバー", "リリカ・プリズムリバー", "森近霖之助",
  "稗田阿求", "永井圭", "海斗", "佐藤", "田中功次", "戸崎優",
  "下村泉", "中野攻", "奥山真澄", "平沢", "高橋", "ゲン（亜人）",
  "曽我部", "オグラ・イクヤ", "永井慧理子", "IBM（黒い幽霊）", "赤血球", "白血球（好中球）",
  "血小板", "キラーT細胞", "ヘルパーT細胞", "制御性T細胞", "マクロファージ", "樹状細胞",
  "NK細胞", "B細胞", "メモリーT細胞", "好酸球", "好塩基球", "マスト細胞",
  "単球", "骨髄球", "赤芽球", "ナイーブT細胞", "がん細胞", "乳酸菌",
  "夜神月", "L（DEATH NOTE）", "弥海砂", "リューク", "レム（DEATH NOTE）", "ニア",
  "メロ（DEATH NOTE）", "夜神総一郎", "松田桃太", "相沢周市", "模木完造", "宇生田広数",
  "魅上照", "高田清美", "ワタリ", "南空ナオミ", "レイ・ペンバー", "シドウ",
  "ジェラス", "火口卿介", "ゴジラ", "モスラ", "キングギドラ", "ラドン",
  "アンギラス", "メカゴジラ", "ビオランテ", "スペースゴジラ", "デストロイア", "ヘドラ",
  "ガイガン", "メガロ", "ジェットジャガー", "キングシーサー", "バラゴン", "ガイラ",
  "サンダ", "ムートー", "キングコング", "シン・ゴジラ", "ゴジラウルティマ", "ゴジラアース",
  "ゴジラ・フィリウス", "ゴジラテレストリス", "ゴジラエヴォルヴ", "岡部稔", "宗像羊朗", "岩戸椿芽",
  "二ノ宮ルミ", "宮崎あや", "由里", "ミキ（すずめの戸締まり）", "ブリュンヒルデ（終末のワルキューレ）", "ゲル（終末のワルキューレ）",
  "呂布奉先", "トール（終末のワルキューレ）", "アダム（終末のワルキューレ）", "ゼウス（終末のワルキューレ）", "佐々木小次郎（終末のワルキューレ）", "ポセイドン（終末のワルキューレ）",
  "ジャック・ザ・リッパー（終末のワルキューレ）", "ヘラクレス（終末のワルキューレ）", "雷電為右衛門", "シヴァ（終末のワルキューレ）", "釈迦（終末のワルキューレ）", "零福",
  "始皇帝", "ハデス（終末のワルキューレ）", "ニコラ・テスラ", "ベルゼブブ（終末のワルキューレ）", "レオニダス王", "アポロン（終末のワルキューレ）",
  "沖田総司（終末のワルキューレ）", "スサノヲノミコト（終末のワルキューレ）", "オーディン（終末のワルキューレ）", "アヌビス（終末のワルキューレ）", "坂田金時（終末のワルキューレ）", "ミシェル・ノストラダムス",
  "ユル", "アサ（黄泉のツガイ）", "デラ", "ハナ（黄泉のツガイ）", "ガブちゃん", "左右様",
  "影森ジン", "影森ゴンゾウ", "影森ヒカル", "黒谷アキオ", "田寺ロウエイ", "黒谷ハルオ",
  "御陵", "ガブリエル（黄泉のツガイ）", "水之江梅", "陸奥こまろ", "古都吹寿子", "照井有栖",
  "尾鳥たん", "平塚敏深", "水之江松", "古都吹真幸", "青木タツコ", "梶リュウジ",
  "蛇目わに", "月岡つかさ", "アスタ", "ユノ", "ノエル・シルヴァ", "ヤミ・スケヒロ",
  "ウィリアム・ヴァンジャンス", "ユリウス・ノヴァクロノ", "マグナ・スウィング", "ラック・ボルティア", "フィンラル・ルーラケイス", "バネッサ・エノテーカ",
  "チャーミー・パピットソン", "ゴーシュ・アドレイ", "ゴードン・アグリッパ", "ゾラ・イデアーレ", "ミモザ・ヴァーミリオン", "デンジ（チェンソーマン）",
  "ポチタ", "マキマ", "早川アキ", "パワー", "姫野", "東山コベニ",
  "岸辺", "レゼ", "三鷹アサ", "黒瀬ユウタロウ", "天童ミチコ", "円（チェンソーマン）",
  "伏（チェンソーマン）", "三船フミコ", "飢餓の悪魔", "死の悪魔", "火の悪魔", "落下の悪魔",
  "闇の悪魔", "永遠の悪魔", "銃の悪魔", "地獄の悪魔", "罰の悪魔", "呪いの悪魔",
  "未来の悪魔", "幽霊の悪魔", "狐の悪魔", "サンタクロース", "田中脊髄剣", "岩井宗久",
  "御船千早", "東郷一二三", "織田信也", "吉田寅之助", "マダラメ・アザゼル・イチリュウサイ", "カネシロ・バエル・ジュンヤ",
  "オクムラ・マモン・クニカズ", "シドウ・サマエル・マサヨシ", "パレスの主・カモシダ", "金城の手下", "シャドウ冴", "シャドウ明智",
  "メリオダス", "エリザベス（七つの大罪）", "ホーク", "ディアンヌ", "バン（七つの大罪）", "キング（七つの大罪）",
  "ゴウセル", "マーリン（七つの大罪）", "エスカノール", "エレイン", "ゼルドリス", "エスタロッサ",
  "デリエリ", "モンスピート", "ガラン（七つの大罪）", "ドロール", "チャンドラー", "キューザック",
  "架橋明日", "花籠咲", "ルベル", "ナッセ", "六階堂七斗", "バレ",
  "生流奏", "メイザ", "底谷一", "バルタ", "中海修滋", "山田美々々",
  "結糸向", "ミライ（プラチナエンド）", "手毬由理", "南河水清", "ロドリゲス頓馬", "神保球場",
  "米田我工", "ヤゼリ", "比企谷八幡", "雪ノ下雪乃", "由比ヶ浜結衣", "一色いろは",
  "比企谷小町", "平塚静", "戸塚彩加", "葉山隼人", "三浦優美子", "海老名姫菜",
  "川崎沙希", "材木座義輝", "折本かおり", "城廻めぐり", "雪ノ下陽乃", "鶴見留美",
  "相模南", "川崎大志", "戸部翔", "剛田猛男", "大和凜子", "砂川誠",
  "砂川愛", "剛田ゆり子", "剛田豊", "山崎菜々子", "栗原オリエ", "天海悠紀華",
  "織田隼人", "田中（俺物語）", "加賀見", "凜子の父", "凜子の母", "猛男の祖父",
  "猛男の祖母", "砂川の母", "砂川の父", "羽瀬川小鷹", "三日月夜空", "柏崎星奈",
  "志熊理科", "ちいかわ", "ハチワレ", "うさぎ", "モモンガ", "くりまんじゅう",
  "シーサー", "ラッコ", "古本屋", "江戸川コナン", "工藤新一", "毛利蘭",
  "毛利小五郎", "灰原哀", "阿笠博士", "服部平次", "遠山和葉", "怪盗キッド",
  "安室透", "赤井秀一", "世良真純", "鈴木園子", "ジン", "ベルモット",
  "山野バン", "川村アミ", "青島カズヤ", "花咲ラン", "仙道ダイキ", "郷田ハンゾウ",
  "財前創介", "大空ヒロ", "ジェシカ・カイオス", "古城アスカ", "海道ジン", "八神英二",
  "山野淳一郎", "アキレス", "オーディーン", "パンドラ", "エルシオン", "ミネルバ",
  "ジャンヌD", "トリトーン", "ペルセウス", "イカロス", "ルシファー", "ジ・エンペラー",
  "ゼノン", "寶月夜宵", "孫悟飯", "孫悟天", "トランクス", "ベジータ",
  "ピッコロ", "クリリン", "ヤムチャ", "天津飯", "餃子", "ブルマ",
  "チチ", "亀仙人", "ランチ", "ウーロン", "プーアル", "牛魔王",
  "ビーデル", "パン", "ブラ", "ウーブ", "ミスター・サタン", "魔人ブウ",
  "デンデ", "ミスター・ポポ", "カリン", "神様", "界王", "老界王神",
  "界王神", "ベジット", "ゴジータ", "ゴテンクス", "ブロリー", "パラガス",
  "クウラ", "ターレス", "スラッグ", "ジャネンバ", "ボージャック", "人造人間8号",
  "人造人間16号", "人造人間17号", "人造人間18号", "人造人間19号", "ドクター・ゲロ", "人造人間21号",
  "セル", "ピラフ", "シュウ", "マイ", "桃白白", "鶴仙人",
  "ブラック参謀", "レッド総帥", "ブルー将軍", "ムラサキ曹長", "メタリック軍曹", "ラディッツ",
  "ナッパ", "ザーボン", "ドドリア", "ギニュー", "リクーム", "バータ",
  "ジース", "グルド", "キュイ", "コルド大王", "フリーザ", "バーダック",
  "ギネ", "セリパ", "トーマ", "ビルス", "ウイス", "シャンパ",
  "ヴァドス", "全王", "大神官", "ヒット", "キャベ", "カリフラ",
  "ケール", "フロスト", "ボタモ", "マゲッタ", "ジレン", "トッポ",
  "ディスポ", "ゴワス", "ザマス", "ゴクウブラック", "合体ザマス", "モロ",
  "メルス", "グラノラ", "エレク", "チライ", "レモ", "ハーゴン",
  "シドー", "デスタムーア", "ムドー", "ドルマゲス", "ラプソーン", "オルゴ・デミーラ",
  "ミルドラース", "ダークドレアム", "グラコス", "ジャミ", "ゴンズ", "ゲマ",
  "イブール", "マルチェロ", "レオパルド", "エルギオス", "グレイグ", "カミュ",
  "ベロニカ", "セーニャ", "シルビア", "マルティナ", "ロウ", "ホメロス",
  "ビアンカ", "フローラ", "デボラ", "ヤンガス", "ゼシカ", "ククール",
  "トルネコ", "ミネア", "マーニャ", "ライアン", "ホイミン", "ムーンブルクの王女",
  "サマルトリアの王子", "ローレシアの王子", "カンダタ", "やまたのおろち", "バトルレックス", "キラーマシン",
  "ゴーレム", "ドラゴン", "キメラ", "メタルハンター", "キラーアーマー", "さまようよろい",
  "あくまのきし", "死神貴族", "ベリアル", "アークデーモン", "ギガンテス", "トロール",
  "オーク", "キラーパンサー", "ベビーパンサー", "ドラキー", "まほうつかい", "ミミック",
  "ひとくいばこ", "大さそり", "ヘルバトラー", "ブラックドラゴン", "グレイトドラゴン", "スカイドラゴン",
  "だいまどう", "エビルプリースト", "サタンジェネラル", "ギュメイ将軍", "ロト", "ソロ",
  "パパス", "サンチョ", "レックス", "タバサ", "ダイ", "ポップ",
  "ヒュンケル", "マァム", "クロコダイン", "バラン", "ハドラー", "アバン",
  "ゴメちゃん", "ミストバーン", "キルバーン", "バーン（ダイの大冒険）", "ザボエラ", "フレイザード",
  "ルイーダ", "フウラ", "ポポロ", "レオナ", "水竜ギルギッシュ", "黒き花婿",
  "狂鬼ジーガンフ", "若葉の精霊", "怪獣プスゴン", "大怨霊マアモン", "ウルベア魔神兵", "やみわらし",
  "悪魔ザイガス", "カケル", "ヒカル（サルゲッチュ）", "サトル", "ナツミ", "ハカセ",
  "チャル", "スペクター", "ピポサル", "ピポトロン", "ピポトロンJ", "ピポトロンG",
  "竜王", "ゾーマ", "バラモス", "ピサロ", "エスターク", "テリー",
  "アリーナ", "クリフト", "石神千空", "大木大樹", "小川杠", "コハク（Dr.STONE）",
  "あさぎりゲン", "七海龍水", "獅子王司", "碇シンジ", "惣流・アスカ・ラングレー", "渚カヲル",
  "葛城ミサト", "碇ゲンドウ", "エヴァンゲリオン初号機", "エヴァンゲリオン2号機", "フシ", "ジョアン",
  "マーチ", "パロナ", "ピオラン", "グーグー", "リーン", "シン",
  "オニグマ", "ハヤセ", "カハク", "ヒサメ", "トナリ", "サンデル",
  "ミア（不滅のあなたへ）", "ウーロイ", "フウナ", "タクナハ", "観察者", "ノッカー",
  "ボンシェン", "メサール", "アルメ", "カム", "トド", "エコ",
  "ミズハ", "ハンナ", "ユーキ", "アオキ", "ミモリ", "カイ",
  "ハイロ", "セラ", "イサク", "フシ（オニグマ）", "フシ（マーチ）", "フシ（グーグー）",
  "フシ（ピオラン）", "フシ（トナリ）", "フシ（モグラ）", "フシ（魚）", "フシ（鳥）", "フシ（馬）",
  "フシ（カニ）", "フシ（ヘビ）", "フシ（イノシシ）", "フシ（シカ）", "フシ（ネコ）", "フシ（犬）",
  "ノッカー（核）", "守護団", "酒場の主人", "球", "フシ（パロナ）", "フシ（カハク）",
  "ヤノメの長老", "レンリルの王", "杉元佐一", "アシㇼパ", "白石由竹", "尾形百之助",
  "土方歳三", "鶴見中尉", "谷垣源次郎", "月島軍曹", "高山マリア", "高山ケイト",
  "遊佐葵", "日高日向", "ステラ・レッドフィールド", "柏崎天馬", "羽瀬川隼人", "羽瀬川母",
  "三日月家の執事", "夜空の母", "星奈の母", "星奈の兄", "理科の父", "幸村の母",
  "唯我成幸", "古橋文乃", "緒方理珠", "武元うるか", "桐須真冬", "小美浪あすみ",
  "小美浪あかり", "関城紗和子", "海原智波", "唯我水希", "唯我和樹", "唯我花枝",
  "緒方理珠の父", "緒方理珠の母", "武元うるかの母", "武元うるかの父", "桐須美春", "真冬の母",
  "真冬の父", "冬空コガラシ", "湯ノ花幽奈", "宮崎千紗希", "雨野狭霧", "荒覇吐呑子",
  "伏黒夜々", "ハリー・ポッター", "ロン・ウィーズリー", "ハーマイオニー・グレンジャー", "アルバス・ダンブルドア", "セブルス・スネイプ",
  "ヴォルデモート", "ドラコ・マルフォイ", "ルビウス・ハグリッド", "ミト・フリークス", "ドゥーン", "リスト",
  "エレナ", "イータ", "バッテラ", "ニッケス", "プーハット", "ツボネ",
  "アマネ", "ボドロ", "ゲレタ", "コッコ", "スクワラ", "ゼンジ",
  "ヤマイヌ", "ミミズ", "ヤマアラシ", "ヒル", "フクロウ", "ペギー",
  "ブロヴーダ", "フラッター", "ユンジュ", "コアラ", "シマヌ", "ツベッパ",
  "タイソン", "ルズールス", "サレサレ", "モモゼ", "マラヤム", "ワブル",
  "オイト", "サイユウ", "クルック", "マハ・ゾルディック", "ナニカ", "ビゼフ",
  "リンセン", "ビヨンド・ネテロ", "ドン・フリークス", "アベ", "コン", "ディーゴ",
  "セドカン", "ベンドット", "マジタニ", "ジョネス", "ニコル（HUNTER×HUNTER）", "キルア・ゾルディック",
  "クラピカ", "レオリオ・パラディナイト", "ヒソカ・モロウ", "イルミ・ゾルディック", "クロロ・ルシルフル", "フェイタン・ポートオ",
  "マチ・コマチネ", "シャルナーク", "フィンクス・マグカブ", "フランクリン・ボルドー", "シズク・ムラサキ", "パクノダ",
  "ウボォーギン", "ノブナガ・ハザマ", "ボノレノフ・ンドンゴ", "コルトピ", "メルエム", "ネフェルピトー",
  "シャウアプフ", "モントゥトゥユピー", "コムギ", "アイザック・ネテロ", "ビスケット・クルーガー", "ウイング",
  "ズシ", "ジン・フリクス", "ノヴ", "モラウ・マッカーナーシ", "ナックル・バイン", "シュート・マクマホン",
  "パーム・シベリア", "イカルゴ", "メレオロン", "ウェルフィン", "コルト", "ザザン",
  "レオル", "ヂートゥ", "女王アント", "シルバ・ゾルディック", "ゼノ・ゾルディック", "キキョウ・ゾルディック",
  "ミルキ・ゾルディック", "カルト・ゾルディック", "アルカ・ゾルディック", "ゴトー", "カナリア", "トンパ",
  "ポックル", "ポンズ", "ハンゾー", "サトツ", "メンチ", "ブハラ",
  "リッポー", "サダソ", "ギド", "リーベルト", "ゼパイル", "センリツ",
  "バショウ", "ヴェーゼ", "ダルツォルネ", "ネオン・ノストラード", "ライト・ノストラード", "ツェリードニヒ",
  "ベンジャミン・ホイコーロ", "カミーラ", "ハルケンブルグ", "カチョウ", "フウゲツ", "モレナ・プルード",
  "ヒンリギ・ビガンダフィーノ", "ビル", "テータ", "バビマイナ", "レイザー", "ゲンスルー",
  "ツェズゲラ", "ゴレイヌ", "アベンガネ", "ビノールト", "サブ", "バラ",
  "アモリ兄弟", "パリストン・ヒル", "チードル・ヨークシャー", "ミザイストム・ナナ", "カンザイ", "サッチョウ・コバヤカワ",
  "ボトバイ・ギガンテ", "ギンタ", "ピヨン", "ラモット", "ビーン", "円堂守",
  "豪炎寺修也", "鬼道有人", "風丸一郎太", "染岡竜吾", "壁山塀吾郎", "栗松鉄平",
  "半田真市", "少林寺歩", "土門飛鳥", "一之瀬一哉", "目金欠流", "吹雪士郎",
  "吹雪アツヤ", "基山ヒロト", "緑川リュウジ", "南雲晴矢", "涼野風介", "宇都宮虎丸",
  "飛鷹征矢", "佐久間次郎", "源田幸次郎", "不動明王", "亜風炉照美", "綱海条介",
  "立向居勇気", "砂木沼治", "影山零治", "円堂大介", "松風天馬", "神童拓人",
  "剣城京介", "西園信助", "倉間典人", "浜野海士", "狩屋マサキ", "三国太一",
  "霧野蘭丸", "フェイ・ルーン", "白竜", "雨宮太陽", "井吹宗正", "菜花黄名子",
  "瞬木隼人", "真名部陣一郎", "鉄角真", "皆帆和人", "雪村豹牙", "九坂隆二",
  "円堂カノン", "ジョナサン・ジョースター", "ロバート・E・O・スピードワゴン", "ウィル・A・ツェペリ", "ディオ・ブランドー", "ジョセフ・ジョースター",
  "シーザー・A・ツェペリ", "リサリサ", "ルドル・フォン・シュトロハイム", "カーズ", "エシディシ", "ワムウ",
  "ジャン・ピエール・ポルナレフ", "モハメド・アヴドゥル", "イギー", "DIO", "ヴァニラ・アイス", "ホル・ホース",
  "ンドゥール", "マライア", "ペット・ショップ", "東方仗助", "虹村億泰", "広瀬康一",
  "岸辺露伴", "吉良吉影", "山岸由花子", "矢安宮重清", "辻彩", "支倉未起隆",
  "片桐安十郎", "虹村形兆", "トニオ・トラサルディー", "間田敏和", "音石明", "ジョルノ・ジョバァーナ",
  "ブローノ・ブチャラティ", "レオーネ・アバッキオ", "グイード・ミスタ", "ナランチャ・ギルガ", "パンナコッタ・フーゴ", "トリッシュ・ウナ",
  "ディアボロ", "ヴィネガー・ドッピオ", "ポルポ", "プロシュート", "リゾット・ネエロ", "チョコラータ",
  "空条徐倫", "エルメェス・コステロ", "フー・ファイターズ", "ナルシソ・アナスイ", "ウェザー・リポート", "エンリコ・プッチ",
  "エンポリオ・アルニーニョ", "ジョニィ・ジョースター", "ジャイロ・ツェペリ", "ファニー・ヴァレンタイン", "ディエゴ・ブランドー", "ホット・パンツ",
  "ウェカピポ", "東方定助", "広瀬康穂", "東方常敏", "透龍", "豆銑礼",
  "ジョディオ・ジョースター", "ドラゴナ・ジョースター", "パコ・ラブランテス", "ウサギ・アロハオエ", "チャーミング・マン", "タルカス",
  "ブラフォード", "ダイアー", "ストレイツォ", "サンタナ", "ダニエル・J・ダービー", "テレンス・T・ダービー",
  "アレッシー", "オインゴ", "ボインゴ", "ミドラー", "エンヤ婆", "J・ガイル",
  "ラバーソウル", "ケンゾー", "グッチョ", "リキエル", "ドナテロ・ヴェルサス", "ギアッチョ",
  "メローネ", "ペッシ", "セッコ", "ルーシー・スティール", "リンゴ・ロードアゲイン", "サンドマン",
  "東方常秀", "東方カアト", "西澤桃華", "サブロー", "東谷小雪", "アンゴル＝モア",
  "ポール森山", "556", "ラビー", "ヴァイパー（ケロロ軍曹）", "ガルル中尉", "ゾルル兵長",
  "プルル看護長", "ダークケロロ", "野原みさえ", "野原ひろし", "野原ひまわり", "シロ（クレヨンしんちゃん）",
  "風間トオル", "桜田ネネ", "佐藤マサオ", "ボーちゃん", "信", "嬴政",
  "王騎", "羌瘣", "李牧", "桓騎", "楊端和", "河了貂",
  "ソラ", "リク", "ロクサス", "ナミネ", "シオン（キングダムハーツ）", "アクセル",
  "テラ", "アクア（キングダムハーツ）", "ヴェントゥス", "ヴァニタス", "マスター・ゼアノート", "アンセム",
  "ゼムナス", "サイクス", "シグバール", "ザルディン", "ヴィクセン", "レクセウス",
  "ゼクシオン", "デミックス", "ルクソード", "マールーシャ", "ラクシーヌ", "ドナルドダック",
  "グーフィー", "ミッキーマウス", "ミニーマウス", "デイジーダック", "プルート", "ピート",
  "チップ", "デール", "スクルージ・マクダック", "ヒューイ", "デューイ", "ルーイ",
  "マレフィセント", "ジャファー", "アースラ", "ウーギー・ブーギー", "フック船長", "クロード・フロロー",
  "スカー", "クラウド・ストライフ", "レオン（キングダムハーツ）", "ユフィ・キサラギ", "エアリス・ゲインズブール", "ティファ・ロックハート",
  "セフィロス", "ザックス・フェア", "アーロン（キングダムハーツ）", "ティーダ", "ワッカ", "シド・ハイウィンド",
  "モーグリ", "フィル", "メガラ", "アラジン", "ジャスミン", "ジーニー",
  "シンバ", "ジャック・スケリントン", "サリー", "ジャック・スパロウ", "ウィル・ターナー", "エリザベス・スワン",
  "ヘクター・バルボッサ", "ターザン", "ジェーン・ポーター", "ムーラン", "ムーシュー", "野獣",
  "アリス", "チェシャ猫", "ティンカー・ベル", "シンデレラ", "オーロラ姫", "ラプンツェル",
  "フリン・ライダー", "アナ", "エルサ", "オラフ", "クリストフ", "ヒロ・ハマダ",
  "ベイマックス", "ウッディ", "バズ・ライトイヤー", "サリー（モンスターズ・インク）", "マイク・ワゾウスキ", "ラルフ",
  "レミー", "マスター・エラクゥス", "若きゼアノート", "佐藤和真", "ダクネス", "ウィズ",
  "ゆんゆん", "エリス", "バニル", "猫猫", "壬氏", "高順",
  "玉葉妃", "梨花妃", "小蘭", "李白", "楼蘭妃", "マリオ",
  "ルイージ", "ピーチ姫", "クッパ", "ヨッシー", "ドンキーコング", "ワリオ",
  "キノピオ", "メルタン", "メルメタル", "ライチュウ（アローラのすがた）", "マスキッパ", "ヤクモ（巫女姫霊装）",
  "マリア（メタファー：リファンタジオ）", "ベヒーモス", "ヴェルゴ", "イッショウ", "リオレウス", "リオレイア",
  "ティガレックス", "ナルガクルガ", "ジンオウガ", "ミラボレアス", "うずまきナルト", "うちはサスケ",
  "春野サクラ", "はたけカカシ", "奈良シカマル", "秋道チョウジ", "山中いの", "油女シノ",
  "犬塚キバ", "日向ヒナタ", "環古達", "ギルガメッシュ（FF）", "テリー・ボガード", "ホミカ",
  "日向ネジ", "ロック・リー", "テンテン", "マイト・ガイ", "猿飛アスマ", "夕日紅",
  "自来也", "綱手", "大蛇丸", "薬師カブト", "我愛羅", "カンクロウ",
  "テマリ", "うちはイタチ", "干柿鬼鮫", "デイダラ", "サソリ", "飛段",
  "角都", "小南", "ペイン", "うちはオビト", "トビ", "ゼツ",
  "秋道チョウチョウ", "うちはマダラ", "千手柱間", "千手扉間", "猿飛ヒルゼン", "波風ミナト",
  "うずまきクシナ", "サイ", "ヤマト", "志村ダンゾウ", "うみのイルカ", "シズネ",
  "桃地再不斬", "白（NARUTO）", "キラービー", "エー", "ダルイ", "照美メイ",
  "長十郎", "鬼灯水月", "香燐", "重吾", "大筒木カグヤ", "大筒木ハゴロモ",
  "うちはシスイ", "うちはイズナ", "猿飛木ノ葉丸", "風祭モエギ", "伊勢ウドン", "奈良シカク",
  "山中いのいち", "秋道チョウザ", "日向ヒアシ", "森乃イビキ", "みたらしアンコ", "月光ハヤテ",
  "卯月ユウガオ", "不知火ゲンマ", "並足ライドウ", "エビス", "テウチ", "九喇嘛",
  "守鶴", "又旅", "磯撫", "牛鬼", "重明", "犀犬",
  "穆王", "うちはフガク", "猿飛ミライ", "大筒木アシュラ", "大筒木インドラ", "日向ハナビ",
  "犬塚ハナ", "油女シビ", "加藤ダン", "鬼灯幻月", "無", "三代目雷影",
  "羅砂", "半蔵", "チヨ", "パクラ", "夜叉丸", "うずまきミト",
  "モンキー・D・ルフィ", "ロロノア・ゾロ", "ナミ", "ウソップ", "サンジ", "トニートニー・チョッパー",
  "ニコ・ロビン", "フランキー", "ブルック", "ジンベエ", "ポートガス・D・エース", "サボ",
  "トラファルガー・ロー", "ユースタス・キッド", "ボア・ハンコック", "岳羽ゆかり", "伊織順平", "山岸風花",
  "桐条美鶴", "真田明彦", "荒垣真次郎", "アイギス", "スンスン", "天田乾",
  "コロマル", "ネフェルタリ・ビビ", "レベッカ（ONE PIECE）", "しらほし", "光月モモの助", "光月おでん",
  "錦えもん", "傳ジロー", "キャロット", "ペドロ", "シャーロット・プリン", "シャーロット・カタクリ",
  "シルバーズ・レイリー", "シャッキー", "ケイミー", "はっちゃん", "コビー", "ヘルメッポ",
  "モンキー・D・ガープ", "センゴク", "ツル", "スモーカー", "たしぎ", "ヒナ",
  "X・ドレーク", "バジル・ホーキンス", "スクラッチメン・アプー", "ジュエリー・ボニー", "ウルージ", "カポネ・ベッジ",
  "キラー", "バルトロメオ", "キャベンディッシュ", "ベラミー", "ドンキホーテ・ロシナンテ", "サー・クロコダイル",
  "ドンキホーテ・ドフラミンゴ", "ジュラキュール・ミホーク", "バーソロミュー・くま", "ゲッコー・モリア", "ペローナ", "バギー",
  "アルビダ", "アーロン", "キャプテン・クロ", "ドン・クリーク", "ギン", "赤足のゼフ",
  "エネル", "ワイパー", "ロブ・ルッチ", "カク", "カリファ", "ブルーノ",
  "スパンダム", "マゼラン", "ハンニャバル", "ボン・クレー", "エンポリオ・イワンコフ", "イナズマ",
  "ダズ・ボーネス", "マーシャル・D・ティーチ", "ジーザス・バージェス", "シリュウ", "ラフィット", "エドワード・ニューゲート",
  "マルコ", "ジョズ", "ビスタ", "赤髪のシャンクス", "ベン・ベックマン", "ヤソップ",
  "カイドウ", "シャーロット・リンリン", "キング（ワンピース）", "クイーン", "ジャック（ワンピース）", "シャーロット・スムージー",
  "シャーロット・クラッカー", "シャーロット・ペロスペロー", "サカズキ", "クザン", "ボルサリーノ", "ガイモン",
  "志摩リン", "鴨志田卓", "カモシダーマン", "ヤルダバオト", "ニュクス・コア", "カミツレ",
  "ボルケニオン", "ダイナマイト利休", "ミャクミャク", "クー・フーリン（アトラス）", "フウロ", "N",
  "ピーカ", "ジェノス", "キング", "ガロウ", "タツマキ", "フブキ",
  "無免ライダー", "バング", "アトミック侍", "明智左馬介秀満", "柳生十兵衛", "ジャック・ブラン",
  "かえで", "織田信長", "豊臣秀吉", "ナエトル", "ハヤシガメ", "ドダイトス",
  "ヒコザル", "モウカザル", "ゴウカザル", "ポッチャマ", "ポッタイシ", "エンペルト",
  "ムックル", "ムクバード", "ムクホーク", "ビッパ", "ビーダル", "コロボーシ",
  "コロトック", "コリンク", "ルクシオ", "レントラー", "スボミー", "ズガイドス",
  "ラムパルド", "タテトプス", "トリデプス", "ミノムッチ", "ミノマダム", "ガーメイル",
  "ミツハニー", "ビークイン", "パチリス", "ブイゼル", "フローゼル", "チェリンボ",
  "チェリム", "カラナクシ", "トリトドン", "フワンテ", "フワライド", "ミミロル",
  "ミミロップ", "ニャルマー", "ブニャット", "リーシャン", "スカンプー", "スカタンク",
  "ドーミラー", "ドータクン", "ウソハチ", "マネネ", "ピンプク", "ペラップ",
  "ミカルゲ", "フカマル", "ガバイト", "ガブリアス", "ゴンベ", "リオル",
  "ルカリオ", "ヒポポタス", "カバルドン", "スコルピ", "ドラピオン", "グレッグル",
  "ドクロッグ", "ケイコウオ", "ネオラント", "ユキカブリ", "ユキノオー", "ジバコイル",
  "ベロベルト", "ドサイドン", "モジャンボ", "エレキブル", "ブーバーン", "リーフィア",
  "グレイシア", "ロトム", "ユクシー", "エムリット", "アグノム", "ディアルガ",
  "パルキア", "ヒードラン", "レジギガス", "ギラティナ", "クレセリア", "フィオネ",
  "マナフィ", "ダークライ", "シェイミ", "アルセウス", "ビクティニ", "ツタージャ",
  "ジャノビー", "ジャローダ", "ポカブ", "チャオブー", "エンブオー", "ミジュマル",
  "フタチマル", "ダイケンキ", "ヒスイダイケンキ", "ミネズミ", "ミルホッグ", "ヨーテリー",
  "ハーデリア", "ムーランド", "チョロネコ", "レパルダス", "ヤナップ", "ヤナッキー",
  "バオップ", "バオッキー", "ヒヤップ", "ヒヤッキー", "ムンナ", "ムシャーナ",
  "マメパト", "ハトーボー", "ケンホロウ", "シママ", "ゼブライカ", "ダンゴロ",
  "ガントル", "ギガイアス", "コロモリ", "ココロモリ", "モグリュー", "ドリュウズ",
  "タブンネ", "ドッコラー", "ドテッコツ", "ローブシン", "オタマロ", "ガマガル",
  "ガマゲロゲ", "ナゲキ", "ダゲキ", "クルミル", "クルマユ", "ハハコモリ",
  "フシデ", "ホイーガ", "ペンドラー", "モンメン", "エルフーン", "チュリネ",
  "ドレディア", "ヒスイドレディア", "バスラオ", "イダイトウ", "メグロコ", "ワルビル",
  "ワルビアル", "ダルマッカ", "ヒヒダルマ", "ガラルダルマッカ", "ガラルヒヒダルマ", "マラカッチ",
  "イシズマイ", "イワパレス", "ズルッグ", "ズルズキン", "シンボラー", "デスマス",
  "デスカーン", "ガラルデスマス", "デスバーン", "プロトーガ", "アバゴーラ", "アーケン",
  "アーケオス", "ヤブクロン", "ダストダス", "ゾロア", "ゾロアーク", "ヒスイゾロア",
  "ヒスイゾロアーク", "チラーミィ", "チラチーノ", "ゴチム", "ゴチミル", "ゴチルゼル",
  "ユニラン", "ダブラン", "ランクルス", "コアルヒー", "スワンナ", "バニプッチ",
  "バニリッチ", "バイバニラ", "シキジカ", "メブキジカ", "エモンガ", "カブルモ",
  "シュバルゴ", "タマゲタケ", "モロバレル", "プルリル", "ブルンゲル", "ママンボウ",
  "バチュル", "デンチュラ", "テッシード", "ナットレイ", "ギアル", "ギギアル",
  "ギギギアル", "シビシラス", "シビビール", "シビルドン", "リグレー", "オーベム",
  "ヒトモシ", "ランプラー", "シャンデラ", "キバゴ", "オノンド", "オノノクス",
  "クマシュン", "ツンベアー", "フリージオ", "チョボマキ", "アギルダー", "マッギョ",
  "ガラルマッギョ", "コジョフー", "コジョンド", "クリムガン", "ゴビット", "ゴルーグ",
  "コマタナ", "キリキザン", "ドドゲザン", "バッフロン", "ワシボン", "ウォーグル",
  "ヒスイウォーグル", "バルチャイ", "バルジーナ", "クイタラン", "アイアント", "モノズ",
  "ジヘッド", "サザンドラ", "メラルバ", "ウルガモス", "コバルオン", "ビリジオン",
  "ボルトロス", "ランドロス", "レシラム", "ゼクロム", "キュレム", "バドレックス",
  "レイスポス", "ブリザポス", "ケルディオ", "メロエッタ", "ゲノセクト", "ハリマロン",
  "ハリボーグ", "ブリガロン", "フォッコ", "テールナー", "マフォクシー", "ケロマツ",
  "ゲコガシラ", "ゲッコウガ", "ホルビー", "ホルード", "ヤヤコマ", "ヒノヤコマ",
  "ファイアロー", "コフキムシ", "コフーライ", "ビビヨン", "シシコ", "カエンジシ",
  "フラベベ", "フラエッテ", "AZのフラエッテ", "フラージェス", "メェークル", "ゴーゴート",
  "ヤンチャム", "ゴロンダ", "トリミアン", "ニャスパー", "ニャオニクス", "ヒトツキ",
  "ニダンギル", "ギルガルド", "シュシュプ", "フレフワン", "ペロッパフ", "ペロリーム",
  "マーイーカ", "カラマネロ", "カメテテ", "ガメノデス", "クズモー", "ドラミドロ",
  "ウデッポウ", "ブロスター", "エリキテル", "エレザード", "チゴラス", "ガチゴラス",
  "アマルス", "アマルルガ", "ニンフィア", "ルチャブル", "デデンネ", "メレシー",
  "ヌメラ", "ヌメイル", "ヌメルゴン", "ヒスイヌメルゴン", "クレッフィ", "ボクレー",
  "オーロット", "バケッチャ", "パンプジン", "カチコール", "クレベース", "ヒスイクレベース",
  "オンバット", "オンバーン", "ゼルネアス", "イベルタル", "ジガルデ", "ディアンシー",
  "フーパ", "溝口勇児", "野獣先輩", "ライチュウ", "ポッポ", "ピジョン",
  "ピジョット", "コラッタ", "ラッタ", "キャタピー", "トランセル", "バタフリー",
  "オニスズメ", "オニドリル", "ビードル", "コクーン", "スピアー", "アーボ",
  "アーボック", "ドガース", "マタドガス", "サンド", "サンドパン", "ニドラン♀",
  "ニドラン♂", "ニドリーノ", "ニドリーナ", "ニドクイン", "ニドキング", "アローラサンド",
  "アローラサンドパン", "ピッピ", "ピクシー", "ロコン", "キュウコン", "アローラロコン",
  "アローラキュウコン", "プリン", "プクリン", "ズバット", "ゴルバット", "ナゾノクサ",
  "クサイハナ", "ラフレシア", "パラス", "パラセクト", "コンパン", "モルフォン",
  "ディグダ", "ダグトリオ", "アローラディグダ", "アローラダグトリオ", "ニャース", "ペルシアン",
  "アローラニャース", "アローラペルシアン", "コダック", "ゴルダック", "マンキー", "オコリザル",
  "ガーディ", "ヒスイガーディ", "ウインディ", "ヒスイウインディ", "ニョロモ", "ニョロゾ",
  "ニョロボン", "ケーシィ", "ユンゲラー", "フーディン", "ワンリキー", "ゴーリキー",
  "カイリキー", "マダツボミ", "ウツドン", "ウツボット", "メノクラゲ", "ドククラゲ",
  "イシツブテ", "アローライシツブテ", "ゴローン", "アローラゴローン", "ゴローニャ", "アローラゴローニャ",
  "ポニータ", "ギャロップ", "ガラルポニータ", "ガラルギャロップ", "ヤドン", "ガラルヤドン",
  "ヤドラン", "ガラルヤドラン", "コイル", "レアコイル", "カモネギ", "ガラルカモネギ",
  "ドードー", "ドードリオ", "パウワウ", "ジュゴン", "ベトベター", "アローラベトベター",
  "ベトベトン", "アローラベトベトン", "シェルダー", "パルシェン", "ゴース", "ゴースト",
  "ゲンガー", "イワーク", "ハガネール", "スリープ", "スリーパー", "クラブ",
  "キングラー", "ビリリダマ", "ヒスイビリリダマ", "マルマイン", "ヒスイマルマイン", "タマタマ",
  "ナッシー", "アローラナッシー", "カラカラ", "ガラガラ", "アローラガラガラ", "サワムラー",
  "エビワラー", "ベロリンガ", "マタドガス（ガラルのすがた）", "サイホーン", "サイドン", "ラッキー",
  "モンジャラ", "ガルーラ", "タッツー", "シードラ", "トサキント", "アズマオウ",
  "ヒトデマン", "スターミー", "バリヤード", "ガラルバリヤード", "ストライク", "ルージュラ",
  "エレブー", "ブーバー", "カイロス", "ケンタロス", "パルデアケンタロス（コンバット種）", "パルデアケンタロス（ブレイズ種）",
  "パルデアケンタロス（ウォーター種）", "コイキング", "ギャラドス", "ラプラス", "メタモン", "イーブイ",
  "シャワーズ", "サンダース", "ブースター", "ポリゴン", "オムナイト", "オムスター",
  "カブト", "カブトプス", "プテラ", "カビゴン", "フリーザー", "ガラルフリーザー",
  "サンダー", "ガラルサンダー", "ファイヤー", "ガラルファイヤー", "ミニリュウ", "ハクリュー",
  "カイリュー", "ミュウツー", "ミュウ", "アーマードミュウツー", "勇者イレブン", "ハンター",
  "柊ナナ", "テラキオン", "デュオ", "ジバニャン", "ウィスパー", "ブチニャン",
  "布団ちゃん", "もこう", "はんじょう", "高田健志", "エンダードラゴン", "花京院典明",
  "空条承太郎", "マテオ", "御奈新ヶ万出機内", "キモリ", "ジュプトル", "ジュカイン",
  "アチャモ", "ワカシャモ", "バシャーモ", "ミズゴロウ", "ヌマクロー", "ラグラージ",
  "ポチエナ", "グラエナ", "ジグザグマ", "マッスグマ", "ガラルジグザグマ", "ガラルマッスグマ",
  "タチフサグマ", "ケムッソ", "カラサリス", "アゲハント", "マユルド", "ドクケイル",
  "ハスボー", "ハスブレロ", "ルンパッパ", "タネボー", "コノハナ", "ダーテング",
  "スバメ", "オオスバメ", "キャモメ", "ペリッパー", "ラルトス", "キルリア",
  "サーナイト", "エルレイド", "アメタマ", "アメモース", "キノココ", "キノガッサ",
  "ナマケロ", "ヤルキモノ", "ケッキング", "ツチニン", "テッカニン", "ヌケニン",
  "ゴニョニョ", "ドゴーム", "バクオング", "マクノシタ", "ハリテヤマ", "ルリリ",
  "ノズパス", "ダイノーズ", "エネコ", "エネコロロ", "ヤミラミ", "クチート",
  "ココドラ", "コドラ", "ボスゴドラ", "アサナン", "チャーレム", "ラクライ",
  "ライボルト", "プラスル", "マイナン", "バルビート", "イルミーゼ", "ロゼリア",
  "ロズレイド", "ゴクリン", "マルノーム", "キバニア", "サメハダー", "ホエルコ",
  "ホエルオー", "ドンメル", "バクーダ", "コータス", "バネブー", "ブーピッグ",
  "パッチール", "ナックラー", "ビブラーバ", "フライゴン", "サボネア", "ノクタス",
  "チルット", "チルタリス", "ザングース", "ハブネーク", "ルナトーン", "ソルロック",
  "ドジョッチ", "ナマズン", "ヘイガニ", "シザリガー", "ヤジロン", "ネンドール",
  "リリーラ", "ユレイドル", "アノプス", "アーマルド", "ヒンバス", "ミロカロス",
  "ポワルン", "カクレオン", "カゲボウズ", "ジュペッタ", "ヨマワル", "サマヨール",
  "ヨノワール", "トロピウス", "チリーン", "アブソル", "ソーナノ", "ユキワラシ",
  "オニゴーリ", "ユキメノコ", "タマザラシ", "トドグラー", "トドゼルガ", "パールル",
  "ハンテール", "サクラビス", "ジーランス", "ラブカス", "タツベイ", "コモルー",
  "ボーマンダ", "ダンバル", "メタング", "レジロック", "レジアイス", "レジスチル",
  "ラティアス", "ラティオス", "カイオーガ", "グラードン", "レックウザ", "ジラーチ",
  "デオキシス", "フシギソウ", "フシギバナ", "ヒトカゲ", "リザード", "リザードン",
  "ゼニガメ", "カメール", "カメックス", "チコリータ", "ベイリーフ", "メガニウム",
  "ヒノアラシ", "マグマラシ", "バクフーン", "ワニノコ", "アリゲイツ", "オーダイル",
  "オタチ", "オオタチ", "ホーホー", "ヨルノズク", "レディバ", "レディアン",
  "イトマル", "アリアドス", "クロバット", "チョンチー", "ランターン", "ピチュー",
  "ピィ", "ププリン", "トゲピー", "トゲチック", "トゲキッス", "ネイティ",
  "ネイティオ", "メリープ", "モココ", "デンリュウ", "キレイハナ", "マリル",
  "マリルリ", "ウソッキー", "ニョロトノ", "ハネッコ", "ポポッコ", "ワタッコ",
  "エイパム", "エテボース", "ヒマナッツ", "キマワリ", "ヤンヤンマ", "メガヤンマ",
  "ウパー", "パルデアウパー", "ヌオー", "エーフィ", "ブラッキー", "ヤミカラス",
  "ドンカラス", "ヤドキング", "ガラルヤドキング", "ムウマ", "ムウマージ", "アンノーン",
  "ソーナンス", "キリンリキ", "リキキリン", "クヌギダマ", "フォレトス", "ノコッチ",
  "ノココッチ", "グライガー", "グライオン", "ブルー", "グランブル", "ハリーセン",
  "ヒスイハリーセン", "ハリーマン", "ハッサム", "ツボツボ", "ヘラクロス", "ニューラ",
  "ヒスイニューラ", "マニューラ", "ヒメグマ", "リングマ", "ガチグマ", "マグマッグ",
  "マグカルゴ", "ウリムー", "イノムー", "マンムー", "サニーゴ", "ガラルサニーゴ",
  "テッポウオ", "オクタン", "デリバード", "マンタイン", "エアームド", "デルビル",
  "ヘルガー", "キングドラ", "ゴマゾウ", "ドンファン", "ポリゴン2", "ポリゴンZ",
  "オドシシ", "アヤシシ", "ドーブル", "バルキー", "カポエラー", "ムチュール",
  "エレキッド", "ブビィ", "ミルタンク", "ハピナス", "ライコウ", "エンテイ",
  "スイクン", "ヨーギラス", "サナギラス", "バンギラス", "ルギア", "カナリィ", "ワナイダー", "ハラバリー", "ソウブレイズ",
  "ホウオウ", "セレビィ", "アルル・ナジャ", "アミティ", "ドラコケンタウロス", "シェゾ・ウィグィィ",
  "ルルー", "サタン（ぷよぷよ）", "カーバンクル", "ラグナス・ビシャシ", "ウィッチ（ぷよぷよ）", "セリリ",
  "ハーピー", "スケルトンT", "すけとうだら", "ミノタウロス", "キキーモラ", "チコ",
  "のほほ", "パノッティ", "ゾウ大魔王", "あくま（ぷよぷよ）", "インキュバス", "おしゃれコウベ",
  "さそりまん", "バロメッツ", "フランケンズ", "コカトリス", "フェーリ", "レムレス",
  "シグ", "クルーク", "ラフィーナ", "ユウ（ぷよぷよ）", "ティ", "エコロ",
  "ダークアルル", "ポポイ", "あやしいクルーク", "おにおん", "サキュバス", "ナツキ・スバル",
  "エミリア", "ラム", "ベアトリス", "ロズワール・L・メイザース", "パック", "エキドナ",
  "ラインハルト・ヴァン・アストレア", "斉木楠雄", "燃堂力", "海藤瞬", "照橋心美", "窪谷須亜蓮",
  "鳥束零太", "アクション仮面", "ぶりぶりざえもん", "酢乙女あい", "黒磯", "よしなが先生",
  "まつざか先生", "園長先生", "上尾先生", "野原銀の介", "野原つる", "ふかづめ竜子",
  "ベベノム", "アーゴヨン", "HIKAKIN", "はじめしゃちょー", "東海オンエア", "フィッシャーズ",
  "すしらーめん《りく》", "ラファエル（YouTuber）", "リムル・テンペスト", "ミリム・ナーヴァ", "シュナ", "シオン",
  "ベニマル", "ソウエイ", "ハクロウ", "ランガ", "ゴブタ", "ヴェルドラ・テンペスト",
  "ポムケン", "ミオリー", "ハブロウ", "早乙女乱馬", "女らんま", "天道あかね",
  "シャンプー", "響良牙", "久遠寺右京", "九能帯刀", "ムース", "八宝斎",
  "早乙女玄馬", "シバター", "コムドット", "平成フラミンゴ", "スカイピース", "ポッキー",
  "釈迦", "スタンミ", "よしなま", "らっしゃー", "みゃこ", "はなまきドラゴ",
  "ももんじゃ", "ぐんたいガニ", "ナスビナーラ", "キャットリベリオ", "どんちゃん", "タコピー",
  "久世しずか", "雲母坂まりな", "東直樹", "佐野万次郎", "龍宮寺堅", "花垣武道",
  "場地圭介", "松野千冬", "三ツ谷隆", "林田春樹", "林良平", "河田ナホヤ",
  "河田ソウヤ", "武藤泰宏", "半間修二", "稀咲鉄太", "羽宮一虎", "乾青宗",
  "九井一", "柴大寿", "柴八戒", "柴柚葉", "黒川イザナ", "鶴蝶",
  "灰谷蘭", "灰谷竜胆", "望月莞爾", "斑目獅音", "佐野真一郎", "佐野エマ",
  "橘日向", "橘直人", "千堂敦", "乃木憂助", "野崎守", "ドラム",
  "ベキ", "ノコル", "ジャミーン", "黒須駿", "新庄浩太郎", "キズナアイ",
  "月ノ美兎", "兎田ぺこら", "宝鐘マリン", "白上フブキ", "星街すいせい", "さくらみこ",
  "戌神ころね", "ツチノコ", "コマさん", "コマじろう", "USAピョン", "メラメライオン",
  "オロチ", "キュウビ", "ふぶき姫", "なまはげ", "土蜘蛛", "酒呑童子",
  "バクロ婆", "ヒキコウモリ", "ろくろ首", "から傘お化け", "一つ目小僧", "トホホギス",
  "ワカメくん", "コンブさん", "メカブちゃん", "ひも爺", "ムダヅカイ", "グレるりん",
  "ノガッパ", "あつガルル", "さむガリ", "ガブニャン", "ロボニャン", "ブシニャン",
  "ししコマ", "花子さん", "ぬらりひょん", "カブキロイド", "ダークニャン", "ゴルニャン",
  "サファイニャン", "ルビニャン", "エメラルニャン", "トパニャン", "ダイヤニャン", "未空イナホ",
  "フミちゃん", "クマ", "カンチ", "メラメラの妖怪ウォッチ", "ポカポカの妖怪", "イライラの妖怪",
  "ガマンの妖怪", "センポクカンポク", "仲居ちとせ", "神刀朧", "兵藤聡", "龍雅玄士郎",
  "緋扇かるら", "夢咲春夢", "マトラ", "宵ノ坂酌人", "伏黒夜々の母", "雨野流禅",
  "雨野雲雀", "雨野夕凪", "湯ノ花幽奈の父", "湯ノ花幽奈の母", "タママ二等兵", "クルル曹長",
  "ドロロ兵長", "日向冬樹", "日向夏美", "日向秋", "シーク", "ダルケル",
  "リーバル", "テバ", "ユン坊", "ルージュ", "プルア", "コーガ様",
  "サリア", "ルト", "アリル", "ボコブリン", "モリブリン", "リザルフォス",
  "ライネル", "ヒノックス", "イワロック", "ガーディアン", "チュチュ", "小鳥遊ホシノ",
  "十六夜ノノミ", "黒見セリカ", "奥空アヤネ", "空崎ヒナ", "陸八魔アル", "阿慈谷ヒフミ",
  "早瀬ユウカ", "美甘ネル", "シュルク", "フィオルン", "ホムラ", "ノア",
  "ミオ", "フェイ・フォン・ウォン", "アルトリア・ペンドラゴン", "ギルガメッシュ", "エミヤ", "遠坂凛",
  "クー・フーリン（Fate）", "ジャンヌ・ダルク", "衛宮士郎", "メディア", "ラファウ", "オクジー",
  "バデーニ", "ヨレンタ", "フベルト", "ノヴァク", "ソー", "スティッチ",
  "桐生一馬", "リュウ", "春麗", "風間仁", "ランバール", "オコチョ",
  "キュアブラック", "キュアホワイト", "キュアブロッサム", "仮面ライダー1号", "仮面ライダークウガ", "シャドームーン",
  "アカレンジャー", "ゴーカイレッド", "おそ松", "バカボンのパパ", "しんのすけ", "後藤ひとり",
  "リコ（ポケモン）", "サンゴ", "野比のび太", "アトム", "アンパンマン", "ばいきんまん",
  "竈門炭治郎", "鎹鴉", "初音ミク", "ニュート・スキャマンダー", "甘雨", "パイモン",
  "カフカ（崩壊スターレイル）", "モニカ", "サヨリ", "ナツキ", "サンズ", "パピルス",
  "カイム", "タイラント", "モノクマ", "苗木誠", "須田恭也", "バジル",
  "白銀武", "ケロロ軍曹", "ギロロ伍長", "アンルシア", "ヒューザ", "エステラ",
  "鎧さん", "あのこ", "オデ", "ネコ", "タンクネコ", "おおえのたかゆき",
  "加藤純一", "キヨ", "青天国春", "玉城杏夏", "巨神ネコ", "ゼルダ姫",
  "ガノンドロフ", "ミドナ", "テトラ", "ミファー", "ウルボザ", "インパ",
];
var PINNED_RAW_HP = {
  orgodemir: 210,
  zygarde: 460,
  musashi: 340,
  ganryu: 320,
  gonaishin: 300,
  shizuku: 316,
  camus: 325,
  mizoguchi: 820,
  sfyor: 340,
  kyurem: 360,
  vegeta: 360,
  zekrom: 360,
  reshiram: 360,
  kuzan: 360,
  luffy: 360,
  nami: 320,
  zoro: 360,
  robin: 320,
  hancock: 340,
  yukari: 320,
  junpei: 340,
  fuuka: 300,
  mitsuru: 320,
  akihiko: 340,
  shinjiro: 350,
  aigis: 350,
  ken: 330,
  koromaru: 330,
  sunsun: 300,
  lusamine: 330,
  yoshitsune: 600,
  okuni: 320,
  mdnsamuraitabemi: 320,
  mhanejire: 340,
  mhajiro: 310,
  mipha: 350,
  miariko: 300,
  miabondrewd: 365,
  miareg: 340,
  mmmadoka: 340,
  mmmami: 350,
  mmsayaka: 330,
  mmkyoko: 325,
  mmhomura: 350,
  usopp: 320,
  chopper: 340,
  enel: 350,
  sakazuki: 390,
  ace: 340,
  kizaru: 360,
  gaimon: 340,
  ffbehemoth: 300,
  ycrin: 300,
  flora: 310,
  bianca: 330,
  smtkamoshida: 350,
  smtkamoshidaman: 360,
  smtyaldabaoth: 790,
  mrfmaria: 300,
  harry: 370,
  hermione: 330,
  neville: 350,
  ganyu: 340,
  yusha11: 360,
  calyrex: 360,
  spectrier: 340,
  glastrier: 360
};
var FINAL_HP_PIN = {
  nyxcore: 1500,
  zygarde: 1500,
  heavypokey: 1300,
  pkhuelesa: 400,
  volcanion: 450,
  fgorikyu: 420,
  myakumyaku: 520,
  atluscuchulainn: 540,
  pkhuskyla: 460,
  pkhuen: 500,
  csmdenji: 560,
  csmpochita: 430,
  csmmakima: 580,
  csmaki: 520,
  csmpower: 540,
  csmhimeno: 470,
  csmkobeni: 450,
  csmkishibe: 550,
  csmreze: 540,
  csmasa: 500,
  csmkurose: 480,
  csmtendo: 515,
  csmmadoka: 455,
  csmfushi: 445,
  csmfumiko: 470,
  csmfamine: 460,
  csmdeath: 590,
  csmfire: 540,
  csmfalling: 575,
  csmdarkness: 585,
  csmeternity: 530,
  csmgun: 580,
  csmhell: 565,
  csmpunishment: 550,
  csmcurse: 520,
  csmfuture: 500,
  csmghost: 505,
  csmfox: 525,
  csmsanta: 545,
  csmtanaka: 440,
  p5iwai: 505,
  p5chihaya: 455,
  p5hifumi: 470,
  p5shinya: 445,
  p5yoshida: 490,
  p5madarame: 560,
  p5kaneshiro: 555,
  p5okumura: 565,
  p5shido: 585,
  p5palacekamoshida: 550,
  p5henchman: 460,
  p5shadowsae: 575,
  p5shadowakechi: 570,
  sdsmeliodas: 590,
  sdselizabeth: 520,
  sdshawk: 450,
  sdsdiane: 575,
  sdsban: 560,
  sdsking: 520,
  sdsgowther: 505,
  sdsmerlin: 555,
  sdselaine: 470,
  sdszeldris: 580,
  sdsestarossa: 585,
  sdsderieri: 550,
  sdsmonspeet: 540,
  sdsgaland: 575,
  sdsmelascula: 530,
  sdsgloxinia: 525,
  sdsdrole: 590,
  sdschandler: 565,
  sdscusack: 570,
  pemirai: 485,
  pesaki: 460,
  perubel: 515,
  penasse: 520,
  pemukaido: 500,
  pebare: 505,
  peuryu: 575,
  pemeiza: 545,
  pesokotani: 470,
  pebalta: 510,
  penakaumi: 460,
  peyamada: 455,
  peyuito: 445,
  pechildmirai: 450,
  petemari: 465,
  peminamikawa: 450,
  petonma: 440,
  pejinbo: 580,
  peyoneda: 540,
  peyazeri: 515,
  oghikigaya: 475,
  ogyukinoshita: 485,
  ogyuigahama: 470,
  ogisshiki: 465,
  ogkomachi: 455,
  oghiratsuka: 510,
  ogtotsuka: 450,
  oghayama: 490,
  ogmiura: 485,
  ogebina: 460,
  ogkawasaki: 495,
  ogzaimokuza: 520,
  ogorimoto: 455,
  ogshiromeguri: 475,
  ogharuno: 530,
  ogtsurumi: 440,
  ogsagami: 460,
  ogtaishi: 450,
  ogtobe: 470,
  omtakeo: 580,
  omrinko: 455,
  omsunagawa: 480,
  omai: 475,
  omyuriko: 540,
  omyutaka: 560,
  omnanako: 450,
  omorie: 445,
  omyukika: 460,
  omoda: 500,
  omtanaka: 470,
  omkagami: 455,
  omrinkodad: 505,
  omrinkomom: 475,
  omgrandpa: 530,
  omgrandma: 465,
  omsunamom: 480,
  omsunadad: 510,
  hgkodaka: 495,
  hgyozora: 485,
  hgsena: 500,
  hgyukimura: 460,
  hgrica: 475,
  hgkobato: 450,
  hgmaria: 445,
  hgkate: 495,
  hgaoi: 460,
  hghina: 525,
  hgstella: 510,
  hgtenma: 555,
  hghayato: 520,
  hghasegamom: 470,
  hgbutler: 500,
  hgyozomom: 475,
  hgsenamom: 485,
  hgsenabro: 505,
  hgricadad: 515,
  hgyukimom: 465,
  bbnariyuki: 490,
  bbfumino: 470,
  bbrizu: 465,
  bburuka: 500,
  bbmafuyu: 525,
  bbasumi: 460,
  bbakari: 450,
  bbsekijo: 475,
  bbkawase: 465,
  bbchinami: 460,
  bbmizuki: 470,
  bbkazuki: 440,
  bbhanae: 495,
  bbrizudad: 530,
  bbrizumom: 480,
  bburukamom: 490,
  bburukadad: 520,
  bbmiharu: 485,
  bbmafuyumom: 500,
  bbmafuyudad: 535,
  yrkogarashi: 545,
  yryuuna: 480,
  yrchisaki: 465,
  yrsagiri: 505,
  yrnonko: 555,
  yryaya: 455,
  yrchitose: 470,
  yroboro: 520,
  yrhyodo: 455,
  yrgen: 575,
  yrkarura: 515,
  yrharumu: 480,
  yrmatora: 545,
  yrshakuhito: 555,
  yryayamom: 475,
  yrryuzen: 490,
  yrhibari: 485,
  yryunagi: 510,
  yryuunadad: 525,
  yryuunamom: 485,
  krtamama: 460,
  krkururu: 475,
  krdororo: 500,
  krfuyuki: 455,
  krnatsumi: 495,
  kraki: 505,
  krmomoka: 475,
  krsaburo: 490,
  krkoyuki: 500,
  krmois: 540,
  krpaul: 520,
  kr556: 485,
  krrabby: 455,
  krviper: 525,
  krgaruru: 560,
  krzoruru: 515,
  krpururu: 470,
  krdarkkeroro: 565,
  scmisae: 505,
  schiroshi: 525,
  schimawari: 445,
  scshiro: 465,
  sckazama: 460,
  scnene: 455,
  scmasao: 440,
  scbochan: 480,
  scaction: 560,
  scburiburi: 485,
  scai: 460,
  sckuroiso: 540,
  scyoshinaga: 480,
  scmatsuzaka: 490,
  scencho: 565,
  scageo: 465,
  scginnosuke: 500,
  sctsuru: 475,
  scryuko: 505,
  poipole: 470,
  naganadel: 575,
  ythikakin: 530,
  ythajime: 515,
  ythikaru: 525,
  yttokai: 555,
  ytfischers: 545,
  ytriku: 495,
  ytraphael: 520,
  ytshibata: 545,
  ytcomdot: 555,
  ytheisei: 500,
  ytskypeace: 510,
  ytkureichi: 505,
  ytpocky: 520,
  ytanija: 540,
  ytshaka: 560,
  ytsutanmi: 515,
  ytyoshinama: 505,
  ytrassya: 495,
  ytmyako: 500,
  dqhanamaki: 485,
  dqmomonja: 470,
  dqguntai: 535,
  dqnasubi: 460,
  dqgaikotsu: 490,
  dqcatliberio: 550,
  dqbedlar: 575,
  dqoren: 565,
  dqgilgish: 560,
  dqhanamuko: 545,
  dqjiganf: 570,
  dqwakaba: 480,
  dqpusugon: 555,
  dqmaamon: 565,
  dqurubear: 575,
  dqyamiwarashi: 470,
  dqzaigas: 560,
  sgkakeru: 520,
  sghikaru: 500,
  sgsatoru: 510,
  sgnatsumi: 505,
  sghakase: 495,
  sgcharu: 490,
  sgspecter: 570,
  sgpiposaru: 465,
  sgpipotron: 540,
  sgpipotronj: 555,
  sgpipotorong: 575,
  sgpipotoronk: 545,
  sgukkipink: 480,
  sgukkiblue: 505,
  sgukkired: 540,
  sgukkiwhite: 515,
  sgukkiyellow: 530,
  sgukkigreen: 495,
  sgukkiorange: 510,
  sgukkiking: 575,
  smthero: 535,
  smtlawhero: 520,
  smtchaoshero: 530,
  smtaleph: 545,
  smthiroko: 500,
  smtzayin: 555,
  smtyuko: 505,
  smtchiaki: 525,
  smtisamu: 490,
  smthikawa: 550,
  smtnahobino: 560,
  smtaogami: 560,
  smttao: 500,
  smtyuzuru: 525,
  smtyoko: 535,
  ddarisen: 565,
  ddmercedes: 540,
  ddquina: 495,
  ddselene: 490,
  ddaelinore: 485,
  ddmadeleine: 480,
  ddjulien: 550,
  ddfeste: 475,
  ddaldous: 515,
  ddbarnaby: 500,
  ddedmun: 560,
  ddgrigori: 580,
  ddasalam: 505,
  ddreynard: 495,
  ddserduncan: 530,
  ddaestella: 485,
  ddurdragon: 585,
  dddisa: 505,
  ddnadinia: 520,
  dodangel: 580,
  dodfuriae: 490,
  dodinuart: 515,
  dodverdelet: 530,
  dodarioch: 545,
  dodleonard: 525,
  dodseere: 495,
  dodmanah: 500,
  dodnowe: 555,
  doderis: 530,
  dodurick: 535,
  dodgismor: 560,
  dodhanch: 505,
  dodlegna: 575,
  dodzero: 565,
  dodone: 550,
  dodtwo: 535,
  dodthree: 520,
  dodfour: 535,
  na2b: 560,
  na9s: 510,
  naa2: 555,
  nawhite: 545,
  na6o: 485,
  na21o: 490,
  naadam: 565,
  naeve: 550,
  napascal: 500,
  nadevola: 525,
  napopola: 515,
  naemil: 540,
  naanemone: 530,
  nalily: 495,
  najackass: 505,
  naredgirl: 560,
  naforestking: 520,
  nabeauvoir: 575,
  nacopied: 545,
  nrnieryoung: 510,
  nrnieradult: 575,
  nryonah: 480,
  nrkaine: 560,
  nrweiss: 505,
  nrnoir: 520,
  nrshadowlord: 585,
  nrmaskedking: 530,
  nrfyra: 515,
  nrtyrann: 540,
  nrhalua: 495,
  nrgideon: 500,
  nrjakob: 525,
  nrlouise: 535,
  nrhook: 570,
  nrp33: 555,
  nrkalil: 485,
  nrwhitegirl: 545,
  nrmama: 490,
  nrblackgirl: 550,
  nrdoll: 520,
  nrdimos: 535,
  nrakeha: 555,
  nrargo: 575,
  nrlars: 515,
  nrgriff: 540,
  nrnoelle: 510,
  nrfio: 500,
  nrlevania: 585,
  nrsaryu: 505,
  nryudil: 545,
  nrrion: 520,
  nr063y: 560,
  nr10h: 515,
  nrmarie: 495,
  bkbaki: 565,
  bkyujiro: 590,
  bkjack: 560,
  bkyuichiro: 580,
  bkhanayama: 575,
  bkdoppo: 555,
  bkkatsumi: 545,
  bkshibukawa: 510,
  bkrestu: 565,
  bkkuo: 530,
  bkoliva: 585,
  bkpickle: 590,
  bkmotobe: 535,
  bkshiba: 500,
  bkkosho: 520,
  bkkureha: 515,
  bkdorian: 525,
  bkspeck: 540,
  bkryu: 530,
  mhastalos: 560,
  mhgammoth: 595,
  mhvelkhana: 575,
  mhsafi: 595,
  bdtiz: 520,
  bdagnes: 515,
  bdringabel: 525,
  bdedea: 545,
  bdairy: 490,
  bdprovidence: 595,
  bdyulyana: 505,
  bdvictoria: 495,
  bdvictor: 530,
  bdpurin: 500,
  bdjean: 535,
  bdnikolai: 540,
  bdmagnolia: 530,
  bdyew: 540,
  bdanne: 565,
  bdlester: 555,
  bdoblivion: 580,
  bdenigma: 550,
  ntsarthur: 560,
  ntsmargaret: 505,
  ntsgilthunder: 550,
  ntsgriamore: 560,
  ntshendrickson: 545,
  ntsdreyfus: 555,
  ntshelbram: 500,
  ntszaratras: 565,
  ntsgerheade: 490,
  ntsmatrona: 585,
  ntssariel: 530,
  ntstarmiel: 575,
  ntsludociel: 560,
  ntsmael: 590,
  ntscath: 520,
  ntswild: 580,
  ff14urianger: 515,
  ff14graha: 535,
  ff14tataru: 485,
  ff14hildibrand: 525,
  ff14nanamo: 490,
  ff14raubahn: 570,
  ff14merlwyb: 545,
  hinata: 450,
  sakura: 450,
  pkhuroxie: 400,
  kotatsu: 400,
  terrybogard: 400,
  ffgilgamesh: 500
};
function remapHpForBalanceInner(card) {
  if (card.appearance?.species && LINNAY_HP[card.appearance.species]) return { ...card, hp: LINNAY_HP[card.appearance.species] }; // nda-linnay-v1 指定HP1045
  if (card.appearance?.species && YE_SHUNGUANG_HP[card.appearance.species]) return { ...card, hp: YE_SHUNGUANG_HP[card.appearance.species] }; // nda-ye-shunguang-v1 指定HP1005
  if (card.appearance?.species && STEELIX_HP[card.appearance.species]) return { ...card, hp: STEELIX_HP[card.appearance.species] }; // nda-steelix-v2 指定HP1015
  if (card.appearance?.species && RUNERIGUS_HP[card.appearance.species]) return { ...card, hp: RUNERIGUS_HP[card.appearance.species] }; // nda-runerigus-v2 指定HP915
  if (card.appearance?.species && REMIELLE_DAN_HP[card.appearance.species]) return { ...card, hp: REMIELLE_DAN_HP[card.appearance.species] }; // nda-remielle-dan-v1 指定HP990
  if (card.appearance?.species && SERPERIOR_HP[card.appearance.species]) return { ...card, hp: SERPERIOR_HP[card.appearance.species] }; // nda-serperior-v2 指定HP925
  if (card.appearance?.species && COFAGRIGUS_HP[card.appearance.species]) return { ...card, hp: COFAGRIGUS_HP[card.appearance.species] }; // nda-cofagrigus-v2 指定HP860
  if (card.appearance?.species && EXPLOUD_HP[card.appearance.species]) return { ...card, hp: EXPLOUD_HP[card.appearance.species] }; // nda-exploud-v2 指定HP935
  if (card.appearance?.species && MEOWSCARADA_HP[card.appearance.species]) return { ...card, hp: MEOWSCARADA_HP[card.appearance.species] }; // nda-meowscarada-v2 指定HP920
  if (card.appearance?.species && KORAIDON_HP[card.appearance.species]) return { ...card, hp: KORAIDON_HP[card.appearance.species] }; // nda-koraidon-v2 指定HP1080
  if (card.appearance?.species && MIRAIDON_HP[card.appearance.species]) return { ...card, hp: MIRAIDON_HP[card.appearance.species] }; // nda-miraidon-v2 指定HP1075
  if (card.appearance?.species && SHAGARU_HP[card.appearance.species]) return { ...card, hp: SHAGARU_HP[card.appearance.species] }; // nda-shagaru-v2 指定HP1090
  if (card.appearance?.species && FLUTTERMANE_HP[card.appearance.species]) return { ...card, hp: FLUTTERMANE_HP[card.appearance.species] }; // nda-fluttermane-v2 指定HP1030
  if (card.appearance?.species && BELLATRIX_HP[card.appearance.species]) return { ...card, hp: BELLATRIX_HP[card.appearance.species] }; // nda-bellatrix-v1 指定HP1005
  if (card.appearance?.species && DRUM_HP[card.appearance.species]) return { ...card, hp: DRUM_HP[card.appearance.species] }; // nda-drum-vivant-v2 指定HP925
  if (card.appearance?.species && JANE_DOE_HP[card.appearance.species]) return { ...card, hp: JANE_DOE_HP[card.appearance.species] }; // nda-jane-doe-v2 指定HP1005
  if (card.appearance?.species && LINDVERNE_HP[card.appearance.species]) return { ...card, hp: LINDVERNE_HP[card.appearance.species] }; // nda-lindverne-v1 指定HP1070
  if (card.appearance?.species && MOTSUAKI_GAKI_HP[card.appearance.species]) return { ...card, hp: MOTSUAKI_GAKI_HP[card.appearance.species] }; // nda-motsuaki-gaki-v1 指定HP890
  if (card.appearance?.species && IRONVALIANT_HP[card.appearance.species]) return { ...card, hp: IRONVALIANT_HP[card.appearance.species] }; // nda-ironvaliant-v2 指定HP1005
  if (card.appearance?.species && OWARI_HP[card.appearance.species]) return { ...card, hp: OWARI_HP[card.appearance.species] }; // nda-owari-v1 指定HP1040
  if (card.appearance?.species && UMBREON_HP[card.appearance.species]) return { ...card, hp: UMBREON_HP[card.appearance.species] }; // nda-umbreon-v2 指定HP990
  if (card.appearance?.species && YVONNE_HP[card.appearance.species]) return { ...card, hp: YVONNE_HP[card.appearance.species] }; // nda-yvonne-v1 指定HP1055
  if (card.appearance?.species && SEIKA_ZA_HP[card.appearance.species]) return { ...card, hp: SEIKA_ZA_HP[card.appearance.species] }; // nda-seika-za-v1 指定HP1060
  if (card.appearance?.species && SCORPIAD_HP[card.appearance.species]) return { ...card, hp: SCORPIAD_HP[card.appearance.species] }; // nda-scorpiad-v1 指定HP1095
  if (card.appearance?.species && GENOS_HP[card.appearance.species]) return { ...card, hp: GENOS_HP[card.appearance.species] }; // nda-genos-v2 指定HP1065
  if (card.appearance?.species && GOJO_HP[card.appearance.species]) return { ...card, hp: GOJO_HP[card.appearance.species] }; // nda-gojo-v2 指定HP1180
  if (card.appearance?.species && TOJI_HP[card.appearance.species]) return { ...card, hp: TOJI_HP[card.appearance.species] }; // nda-toji-v2 指定HP1085
  if (card.appearance?.species && VIDEL_HP[card.appearance.species]) return { ...card, hp: VIDEL_HP[card.appearance.species] }; // nda-videl-v1 指定HP915
  if (card.appearance?.species && SORCERER_HP[card.appearance.species]) return { ...card, hp: SORCERER_HP[card.appearance.species] }; // nda-sorcerer-mission-v1 指定HP940
  if (card.appearance?.species && REI_CARDS_HP[card.appearance.species]) return { ...card, hp: REI_CARDS_HP[card.appearance.species] }; // nda-rei-cards-v1 指定HP
  if (card.appearance?.species && TUTORIAL_FOES_HP[card.appearance.species]) return { ...card, hp: TUTORIAL_FOES_HP[card.appearance.species] }; // nda-tutorial-foes-v1 指定HP
  if (card.appearance?.species && YVELTAL_HP[card.appearance.species]) return { ...card, hp: YVELTAL_HP[card.appearance.species] }; // nda-yveltal-v2 指定HP1085
  if (card.appearance?.species && SHISA_HP[card.appearance.species]) return { ...card, hp: SHISA_HP[card.appearance.species] }; // nda-shisa-v2 指定HP905
  if (card.appearance?.species && SUBETE_UBAUNE_HP[card.appearance.species]) return { ...card, hp: SUBETE_UBAUNE_HP[card.appearance.species] }; // nda-subete-ubaune-v1 指定HP1250
  if (card.appearance?.species && IRIS_BW2_HP[card.appearance.species]) return { ...card, hp: IRIS_BW2_HP[card.appearance.species] }; // nda-iris-bw2-v1 指定HP1065
  if (card.appearance?.species && ANARCHY_STOCKING_HP[card.appearance.species]) return { ...card, hp: ANARCHY_STOCKING_HP[card.appearance.species] }; // nda-anarchy-stocking-v1 指定HP1055
  if (card.appearance?.species && KORUNI_ZA_HP[card.appearance.species]) return { ...card, hp: KORUNI_ZA_HP[card.appearance.species] }; // nda-koruni-za-v1 指定HP1045
  if (card.appearance?.species && MOTOKO_HP[card.appearance.species]) return { ...card, hp: MOTOKO_HP[card.appearance.species] }; // nda-motoko-v1 指定HP1060
  if (card.appearance?.species && MARIE_HP[card.appearance.species]) return { ...card, hp: MARIE_HP[card.appearance.species] }; // nda-marie-v1 指定HP1005
  if (card.appearance?.species && AKAZA_HP[card.appearance.species]) return { ...card, hp: AKAZA_HP[card.appearance.species] }; // nda-akaza-v1 指定HP1090
  if (card.appearance?.species && VERONICA_HP[card.appearance.species]) return { ...card, hp: VERONICA_HP[card.appearance.species] }; // nda-veronica-v1 指定HP940
  if (card.appearance?.species && SENYA_HP[card.appearance.species]) return { ...card, hp: SENYA_HP[card.appearance.species] }; // nda-senya-v1 指定HP925/1050
  if (card.appearance?.species && ZENITSU_HP[card.appearance.species]) return { ...card, hp: ZENITSU_HP[card.appearance.species] }; // nda-zenitsu-v1 指定HP965/1040
  if (card.appearance?.species && MITSURI_HP[card.appearance.species]) return { ...card, hp: MITSURI_HP[card.appearance.species] }; // nda-mitsuri-v1 指定HP1045
  if (card.appearance?.species && GINTOKI_HP[card.appearance.species]) return { ...card, hp: GINTOKI_HP[card.appearance.species] }; // nda-gintoki-v1 指定HP1075
  if (card.appearance?.species && KIZUNA_HP[card.appearance.species]) return { ...card, hp: KIZUNA_HP[card.appearance.species] }; // nda-kizuna-v1 指定HP1065
  if (card.appearance?.species && MIKEY_HP[card.appearance.species]) return { ...card, hp: MIKEY_HP[card.appearance.species] }; // nda-mikey-v1 指定HP1060
  if (card.appearance?.species && HIKARI_HP[card.appearance.species]) return { ...card, hp: HIKARI_HP[card.appearance.species] }; // nda-hikari-v1 指定HP1015
  if (card.appearance?.species && CONNIE_HP[card.appearance.species]) return { ...card, hp: CONNIE_HP[card.appearance.species] }; // nda-connie-v1 指定HP925
  if (card.appearance?.species && MIKU_HP[card.appearance.species]) return { ...card, hp: MIKU_HP[card.appearance.species] }; // nda-miku-v1 指定HP1070
  if (card.appearance?.species && AKAI_HP[card.appearance.species]) return { ...card, hp: AKAI_HP[card.appearance.species] }; // nda-akai-v1 指定HP1065
  if (card.appearance?.species && LILLIE_HP[card.appearance.species]) return { ...card, hp: LILLIE_HP[card.appearance.species] }; // nda-lillie-v1 指定HP1020
  if (card.appearance?.species && TETO_HP[card.appearance.species]) return { ...card, hp: TETO_HP[card.appearance.species] }; // nda-teto-v2 指定HP1055
  if (card.appearance?.species && JOTARO_HP[card.appearance.species]) return { ...card, hp: JOTARO_HP[card.appearance.species] }; // nda-jotaro-v1 指定HP1000
  if (card.appearance?.species && JOSUKE_HP[card.appearance.species]) return { ...card, hp: JOSUKE_HP[card.appearance.species] }; // nda-josuke-v1 指定HP980
  if (card.appearance?.species && ROHAN_HP[card.appearance.species]) return { ...card, hp: ROHAN_HP[card.appearance.species] }; // nda-rohan-v1 指定HP940
  if (card.appearance?.species && KORUNI_HP[card.appearance.species]) return { ...card, hp: KORUNI_HP[card.appearance.species] }; // nda-koruni-v1 指定HP970
  if (card.appearance?.species && ANSATSU_HP[card.appearance.species]) return { ...card, hp: ANSATSU_HP[card.appearance.species] }; // nda-ansatsu-99-v1 指定HP
  if (card.appearance?.species && IY_HP[card.appearance.species]) return { ...card, hp: IY_HP[card.appearance.species] }; // nda-inuyasha-99-v1 指定HP
  if (card.appearance?.species && RB_HP[card.appearance.species]) return { ...card, hp: RB_HP[card.appearance.species] }; // nda-reborn-97-v1 指定HP
  if (card.appearance?.species && FT_HP[card.appearance.species]) return { ...card, hp: FT_HP[card.appearance.species] }; // nda-fairytail-100-v1 指定HP
  if (card.appearance?.species && TS_HP[card.appearance.species]) return { ...card, hp: TS_HP[card.appearance.species] }; // nda-tensura-100-v1 指定HP
  if (card.appearance?.species && RZ_HP[card.appearance.species]) return { ...card, hp: RZ_HP[card.appearance.species] }; // nda-rezero-94-v1 指定HP
  if (card.appearance?.species && SAO100_HP[card.appearance.species]) return { ...card, hp: SAO100_HP[card.appearance.species] }; // nda-sao-92-v1 指定HP
  if (card.appearance?.species && OVL_HP[card.appearance.species]) return { ...card, hp: OVL_HP[card.appearance.species] }; // nda-ovl-98-v1 指定HP
  if (card.appearance?.species && TAI_HP[card.appearance.species]) return { ...card, hp: TAI_HP[card.appearance.species] }; // nda-tai-86-v1 指定HP
  if (card.appearance?.species && CN_HP[card.appearance.species]) return { ...card, hp: CN_HP[card.appearance.species] }; // nda-conan-82-v1 指定HP
  if (card.appearance?.species && MHK_HP[card.appearance.species]) return { ...card, hp: MHK_HP[card.appearance.species] }; // nda-mahouka-78-v1 指定HP
  if (card.appearance?.species && TATE_HP[card.appearance.species]) return { ...card, hp: TATE_HP[card.appearance.species] }; // nda-tate-96-v1 指定HP
  if (card.appearance?.species && OPM_HP[card.appearance.species]) return { ...card, hp: OPM_HP[card.appearance.species] }; // nda-opm-99-v1 指定HP
  if (card.appearance?.species && BLUELOCK_HP[card.appearance.species]) return { ...card, hp: BLUELOCK_HP[card.appearance.species] }; // nda-bluelock-98-v1 指定HP
  if (card.appearance?.species && ENEN_HP[card.appearance.species]) return { ...card, hp: ENEN_HP[card.appearance.species] }; // nda-enen-100-v1 指定HP
  if (card.appearance?.species && DRSTONE_HP[card.appearance.species]) return { ...card, hp: DRSTONE_HP[card.appearance.species] }; // nda-drstone-100-v1 指定HP
  if (card.appearance?.species && TOKYOGHOUL_HP[card.appearance.species]) return { ...card, hp: TOKYOGHOUL_HP[card.appearance.species] }; // nda-tokyoghoul-98-v1 指定HP
  if (card.appearance?.species && BLACKCLOVER_HP[card.appearance.species]) return { ...card, hp: BLACKCLOVER_HP[card.appearance.species] }; // nda-blackclover-100-v1 指定HP
  if (card.appearance?.species && SHINGEKI_HP[card.appearance.species]) return { ...card, hp: SHINGEKI_HP[card.appearance.species] }; // nda-shingeki-100-v1 指定HP
  if (card.appearance?.species && GINTAMA_HP[card.appearance.species]) return { ...card, hp: GINTAMA_HP[card.appearance.species] }; // nda-gintama-100-v1 指定HP
  if (card.appearance?.species && HAIKYUU_HP[card.appearance.species]) return { ...card, hp: HAIKYUU_HP[card.appearance.species] }; // nda-haikyuu-99-v1 指定HP
  if (card.appearance?.species && KIMETSU_HP[card.appearance.species]) return { ...card, hp: KIMETSU_HP[card.appearance.species] }; // nda-kimetsu-100-v1 指定HP
  if (card.appearance?.species && HEROACA2_HP[card.appearance.species]) return { ...card, hp: HEROACA2_HP[card.appearance.species] }; // nda-heroaca-200-v1 指定HP
  if (card.appearance?.species && HEROACA_HP[card.appearance.species]) return { ...card, hp: HEROACA_HP[card.appearance.species] }; // nda-heroaca-99-v1 指定HP
  if (card.appearance?.species && BLEACH2_HP[card.appearance.species]) return { ...card, hp: BLEACH2_HP[card.appearance.species] }; // nda-bleach-200-v1 指定HP
  if (card.appearance?.species && BLEACH_HP[card.appearance.species]) return { ...card, hp: BLEACH_HP[card.appearance.species] }; // nda-bleach-100-v1 指定HP
  if (card.appearance?.species && YW3_HP[card.appearance.species]) return { ...card, hp: YW3_HP[card.appearance.species] }; // nda-yw3-100-v1 指定HP
  if (!card.appearance.species) return { ...card, hp: remapOriginalRawHp(card.hp, card.rarity) }; // nda-original-hp-band-v1
  if (KAMEN_RIDER_SPECIES.has(card.appearance.species ?? "")) return card;
  if (SENTAI_SPECIES.has(card.appearance.species ?? "")) return card;
  if (BSD_SPECIES.has(card.appearance.species ?? "")) return card; // 文豪ストレイドッグス50枚 HP固定
  if (FFX_SPECIES.has(card.appearance.species ?? "")) return card; // FFX未公開分C HP固定
  if (DQM4_SPECIES.has(card.appearance.species ?? "")) return card; // nda-dqm4-580-v1 モンスターズ4 HP固定
  if (DQM3_SPECIES.has(card.appearance.species ?? "")) return card; // nda-dqm3-120-v1 モンスターズ3 HP固定
  if (DQMSL_SPECIES.has(card.appearance.species ?? "")) return card; // nda-dqmsl-910-v1 スーパーライト HP固定
  if (IRURUKA_SPECIES.has(card.appearance.species ?? "")) return card; // nda-iruruka-476-v1 イルルカSP HP固定
    if (YAIBA_SPECIES.has(card.appearance.species ?? "")) return card; // YAIBA30枚 HP固定
  if (PRECURE_SPECIES.has(card.appearance.species ?? "")) return card; // プリキュア100枚 HP固定 // スーパー戦隊100枚 HP固定 (2026-12-19) // 仮面ライダー100枚 HP固定 (2026-12-19)
  if (card.appearance.species === "buchinyan") {
    return { ...card, hp: scalePinnedHp(520, card.rarity) };
  }
  const species = card.appearance.species ?? "";
  if (species === "baxcalibur") return { ...card, hp: 900 }; // セグレイブSR指定 (2026-12-22)
  if (species === "shinji") return { ...card, hp: 920 }; // 碇シンジSP指定 (2026-12-22)
  if (species === "kuramanar") return { ...card, hp: 1050 }; // 九喇嘛UR (2026-12-22)
  if (species === "blackkyurem")
    return { ...card, hp: 2000 };
  if (species === "groudon")
    return { ...card, hp: 1050 }; // nda-groudon-omega-v1
  if (species === "kyogre")
    return { ...card, hp: 1070 }; // UR (player 2026-12-19)
  if (species === "malamar")
    return { ...card, hp: 920 }; // nda-malamar-photo-v1
  if (species === "metagross")
    return { ...card, hp: 1040 }; // nda-metagross-photo-v1
  if (species === "darkdialga")
    return { ...card, hp: 2900 }; // 闇のディアルガ LR (player spec 2026-12-19)
  if (species === "metagroudon")
    return { ...card, hp: 3000 }; // nda-meta-groudon-v1
  if (species === "jirachi")
    return { ...card, hp: 960 }; // nda-jirachi-fixed-v1
  if (species === "regieleki")
    return { ...card, hp: 880 }; // nda-regieleki-fixed-v1
  if (species === "regidrago")
    return { ...card, hp: 1040 }; // nda-regidrago-fixed-v1
  if (species === "dragapult")
    return { ...card, hp: 900 }; // nda-dragapult-fixed-v1
  if (species === "ogerponcornerstone")
    return { ...card, hp: 1020 }; // nda-all-20261219b exact
  if (["ogerpon", "ogerponwellspring", "ogerponhearthflame"].includes(species))
    return { ...card, hp: 960 }; // nda-ogerpon-masks-v1
  if (species === "franky") return { ...card, hp: 980 }; // nda-all-20261219b
  if (species === "franky-shogun") return { ...card, hp: 1100 };
  if (species === "eva01") return { ...card, hp: 2900 };
  if (species === "garbodor") return { ...card, hp: 940 };
  if (species === "watchog" || species === "aloe-pokemon") return { ...card, hp: 900 };
  if (species === "padvalkyrie") return { ...card, hp: 980 };
  if (species === "usapyon2026") return { ...card, hp: 880 }; // nda-all-20261219c
  if (species === "usapyon-vader") return { ...card, hp: 920 };
  if (species === "usapyon-emperor") return { ...card, hp: 1000 };
  if (species === "kurapika2026") return { ...card, hp: 940 };
  if (species === "kurapika-emperor") return { ...card, hp: 980 };
  if (species === "christa2026" || species === "historia2026") return { ...card, hp: 900 }; // nda-christa-20261222
  if (species === "mikasa2026") return { ...card, hp: 980 }; // nda-mikasa-20261222
  if (species === "armin2026") return { ...card, hp: 880 }; // nda-armin-20261222
  if (species === "smartfalcon2026") return { ...card, hp: 900 }; // nda-falcon-20261222
  if (species === "eishinflash2026") return { ...card, hp: 910 }; // nda-eishin-20261222
  if (species === "sakuralaurel2026") return { ...card, hp: 920 }; // nda-sakura-20261222
  if (species === "naritatoproad2026") return { ...card, hp: 930 }; // nda-narita-20261222
  if (species === "mejiroardan2026") return { ...card, hp: 880 }; // nda-ardan-20261222
  if (species === "kitasanblack2026") return { ...card, hp: 990 }; // nda-kitasan-20261222
  if (species === "ghislaine2026") return { ...card, hp: 1010 }; // nda-grms-20261223
  if (species === "roxy2026") return { ...card, hp: 950 }; // nda-grms-20261223
  if (species === "madara2026" || species === "madararikudo2026") return { ...card, hp: 1250 }; // nda-grms-20261223
  if (species === "shino2026") return { ...card, hp: 900 }; // nda-grms-20261223
  if (species === "konan2026") return { ...card, hp: 970 }; // nda-kjhgrk-20261223
  if (species === "juubi2026") return { ...card, hp: 1300 }; // nda-kjhgrk-20261223
  if (species === "hoshino2026" || species === "hoshinorinsen2026") return { ...card, hp: 1020 }; // nda-kjhgrk-20261223
  if (species === "gentiana2026") return { ...card, hp: 1040 }; // nda-kjhgrk-20261223
  if (species === "kenny2026") return { ...card, hp: 990 }; // nda-kjhgrk-20261223
  if (species === "rin2026") return { ...card, hp: 890 }; // nda-kjhgrk-20261223
  if (species === "uvogin2026") return { ...card, hp: 1050 };
  if (species === "gonsan2026") return { ...card, hp: 1100 }; // nda-gonsan-v1
  // nda-all-20261219e exact HP
  if (species === "darkrai") return { ...card, hp: 920 };
  if (species === "mimikyu" || species === "mimikyu-busted") return { ...card, hp: 880 };
  if (species === "gon") return { ...card, hp: 900 };
  if (species === "gon-san") return { ...card, hp: 1080 };
  if (species === "razor2026") return { ...card, hp: 1020 };
  if (species === "gawain2026") return { ...card, hp: 1020 }; // 指定仕様
  // nda-six-20261219f exact HP
  if (species === "stakataka") return { ...card, hp: 1060 };
  if (species === "blacephalon") return { ...card, hp: 900 };
  if (species === "megaferaligatr") return { ...card, hp: 1055 };
  // nda-all-20261219g exact HP (仮仕様)
  if (species === "sazare2026") return { ...card, hp: 880 };
  if (species === "suguri-blueberry") return { ...card, hp: 980 };
  // nda-cardsA-20261219 exact HP
  if (species === "kastrohxh") return { ...card, hp: 880 };
  if (species === "slshun") return { ...card, hp: 1080 };
  if (species === "rimuru") return { ...card, hp: 1040 };
  if (species === "machi") return { ...card, hp: 900 };
  if (species === "quaquaval") return { ...card, hp: 940 };
  if (species === "hsamurott") return { ...card, hp: 920 };
  if (species === "leorio") return { ...card, hp: 920 };
  if (species === "whitebeard") return { ...card, hp: 1100 };
  // nda-ff20261219-v1 指定HP
  if (species === "vincent2026" || species === "ffvincent") return { ...card, hp: 960 };
  if (species === "chaos-vincent") return { ...card, hp: 1080 };
  if (species === "safer-sephiroth" || species === "seymour-final") return { ...card, hp: 2900 };
  if (species === "ffyuna") return { ...card, hp: 950 };
  if (species === "sin-gui") return { ...card, hp: 1050 };
  if (species === "auron") return { ...card, hp: 1000 };
  if (species === "sephiroth") return { ...card, hp: 1050 };
  if (species === "ffseymour") return { ...card, hp: 980 };
  if (species === "chaos2026") return { ...card, hp: 1080 };
  if (species === "seymourfinal" || species === "safersephiroth") return { ...card, hp: 2900 };
  if (species === "yuna2026") return { ...card, hp: 950 };
  if (species === "singui") return { ...card, hp: 1050 };
  if (species === "arlongop") return { ...card, hp: 920 };
  if (species === "auronffx") return { ...card, hp: 1000 };
  if (species === "sephiroth2026") return { ...card, hp: 1050 };
  if (species === "seymourguado") return { ...card, hp: 980 };
  if (species === "ffxwakka") return { ...card, hp: 920 };
  if (species === "ffxlulu") return { ...card, hp: 900 };
  if (species === "ffxyunalesca" || species === "ffxyunalesca2" || species === "ffxyunalescafinal") return { ...card, hp: 2900 };
  if (species === "ffxmagus") return { ...card, hp: 1080 };
  if (species === "ffxyuyevon") return { ...card, hp: 3000 };
  if (species === "shinichi2026") return { ...card, hp: 920 }; // 指定仕様
  if (species === "ran2026") return { ...card, hp: 900 }; // nda-ran-v1
  if (species === "conan2026") return { ...card, hp: 860 }; // 指定仕様
  if (species === "hagoromo")
    return { ...card, hp: 1080 }; // nda-hagoromo-photo-v1
  if (species === "floette")
    return { ...card, hp: 880 }; // nda-floette-photo-v1
  if (species === "hatterene")
    return { ...card, hp: 940 }; // nda-hatterene-photo-v1
  if (species === "primalgroudon")
    return { ...card, hp: 1080 };
  if (species === "primalkyogre")
    return { ...card, hp: 1080 };
  if (species === "megarayquaza")
    return { ...card, hp: 1055 };
  if (species === "satoshi")
    return { ...card, hp: 980 };
  if (species === "yaju")
    return { ...card, hp: 810 };
  if (species === "piccolo")
    return { ...card, hp: 950 };
  if (species === "meltan")
    return { ...card, hp: 800 };
  if (species === "melmetal")
    return { ...card, hp: 1080 };
  if (species === "araichu")
    return { ...card, hp: 900 };
  if (species === "carnivine")
    return { ...card, hp: 920 };
  if (species === "mstyakumoreiso")
    return { ...card, hp: 1000 };
  if (species === "gogeta")
    return { ...card, hp: 1050 };
  if (species === "hashirama")
    return { ...card, hp: 1050 };
  if (species === "tobirama")
    return { ...card, hp: 950 };
  if (species === "tsunade")
    return { ...card, hp: 1050 };
  if (species === "itachi")
    return { ...card, hp: 920 };
  if (species === "madara")
    return { ...card, hp: 2700 };
  if (species === "kisame")
    return { ...card, hp: 1050 };
  if (species === "deidara")
    return { ...card, hp: 850 };
  if (species === "sasuke")
    return { ...card, hp: 890 };
  if (species === "naruto")
    return { ...card, hp: 850 };
  if (species === "shikamaru")
    return { ...card, hp: 900 };
  if (species === "kurenai")
    return { ...card, hp: 850 };
  if (species === "asuma")
    return { ...card, hp: 920 };
  if (species === "konohamaru")
    return { ...card, hp: 900 };
  if (species === "pain")
    return { ...card, hp: 1000 };
  if (species === "zabuza")
    return { ...card, hp: 920 };
  if (species === "haku")
    return { ...card, hp: 880 };
  if (species === "sasori")
    return { ...card, hp: 1000 };
  if (species === "kakuzu")
    return { ...card, hp: 1000 };
  if (species === "tobi")
    return { ...card, hp: 900 };
  if (species === "zetsu")
    return { ...card, hp: 900 };
  if (species === "chocho")
    return { ...card, hp: 950 };
  if (species === "ino")
    return { ...card, hp: 880 };
  if (species === "neji")
    return { ...card, hp: 900 };
  if (species === "hinata")
    return { ...card, hp: 880 };
  if (species === "kaguya")
    return { ...card, hp: 2900 };
  if (species === "nrtkinshiki")
    return { ...card, hp: 1020 };
  if (species === "nrtisshiki")
    return { ...card, hp: 1080 };
  if (species === "nrtmitsuki")
    return { ...card, hp: 900 };
  if (species === "choji")
    return { ...card, hp: 950 };
  if (species === "sai")
    return { ...card, hp: 880 };
  if (species === "yamatonar")
    return { ...card, hp: 920 };
  if (species === "orochimaru")
    return { ...card, hp: 980 };
  if (species === "hiruzen")
    return { ...card, hp: 960 };
  if (species === "danzo")
    return { ...card, hp: 950 };
  if (species === "kiba")
    return { ...card, hp: 900 };
  if (species === "eternatus")
    return { ...card, hp: 2700 };
  if (species === "sdsecanor")
    return { ...card, hp: 1080 };
  // 固定カード追加 (player specs 2026-12-18): HP固定。
  if (species === "hydreigon")
    return { ...card, hp: 1010 };
  if (species === "izuna")
    return { ...card, hp: 960 };
  if (species === "kuboyasu")
    return { ...card, hp: 920 };
  if (species === "escavalier")
    return { ...card, hp: 930 };
  if (species === "spidops")
    return { ...card, hp: 830 };
  if (species === "ceruledge")
    return { ...card, hp: 950 };
  if (species === "bellibolt")
    return { ...card, hp: 920 };
  if (species === "futon2026")
    return { ...card, hp: 850 };
  if (species === "phinks")
    return { ...card, hp: 1000 };
  if (species === "prompto")
    return { ...card, hp: 880 };
  if (species === "genthru")
    return { ...card, hp: 960 };
  if (species === "chrollo")
    return { ...card, hp: 1040 };
  if (species === "citron")
    return { ...card, hp: 890 };
  if (species === "zoroark2026")
    return { ...card, hp: 960 };
  if (species === "muku2026") return { ...card, hp: 880 };
  if (species === "megalopunny") return { ...card, hp: 980 };
  if (species === "megadragonite") return { ...card, hp: 1060 };
  if (species === "hisuizoroark") return { ...card, hp: 970 };
  if (species === "kingambit") return { ...card, hp: 960 };
  if (species === "ardyn") return { ...card, hp: 1070 };
  if (species === "killua2026") return { ...card, hp: 900 };
  if (species === "hisoka") return { ...card, hp: 165 };
  if (species === "barbaracle") return { ...card, hp: 920 };
  if (species === "chandelure") return { ...card, hp: 900 };
  if (species === "pippi2026") return { ...card, hp: 800 };
  if (species === "roaringmoon") return { ...card, hp: 1000 };
  if (species === "chili2026") return { ...card, hp: 900 };
  if (species === "furadari") return { ...card, hp: 980 };
  if (species === "nanjamo") return { ...card, hp: 880 };
  if (species === "marshadow2026") return { ...card, hp: 980 };
  if (species === "pheromosa2026") return { ...card, hp: 940 };
  if (species === "meruem") return { ...card, hp: 1090 };
  if (species === "morau") return { ...card, hp: 1010 };
  if (species === "zenohxh") return { ...card, hp: 1000 };
  if (species === "silva") return { ...card, hp: 1020 };
  if (species === "pitou") return { ...card, hp: 1000 };
  if (species === "feitan") return { ...card, hp: 950 };
  if (species === "knov") return { ...card, hp: 940 };
  if (species === "jahagaros") return { ...card, hp: 1020 };
  if (species === "retis") return { ...card, hp: 990 };
  if (species === "lucci") return { ...card, hp: 980 };
  if (species === "dhoulmagus") return { ...card, hp: 970 };
  if (species === "leopardo") return { ...card, hp: 990 };
  if (species === "chamoro") return { ...card, hp: 900 };
  if (species === "terry2026") return { ...card, hp: 970 };
  if (species === "yoshinama2026") return { ...card, hp: 910 };
  if (species === "barbara2026") return { ...card, hp: 860 };
  if (species === "maomao2026") return { ...card, hp: 880 };
  if (species === "jinshi2026") return { ...card, hp: 900 };
  if (species === "pisaro2026") return { ...card, hp: 1000 };
  if (species === "despisaro2026") return { ...card, hp: 1000 };
  if (species === "evilpriest2026") return { ...card, hp: 1000 };
  if (species === "ultimateevilpriest2026") return { ...card, hp: 1000 };
  if (species === "famsul") return { ...card, hp: 900 };
  if (species === "katojun2026") return { ...card, hp: 960 };
  if (species === "garumazzo2026") return { ...card, hp: 1020 };
  if (species === "hachiware2026") return { ...card, hp: 850 };
 if (species === "king2026") return { ...card, hp: 940 };
 if (species === "smoker2026") return { ...card, hp: 980 };
 if (species === "usagi2026") return { ...card, hp: 890 };
 if (species === "tashigi2026") return { ...card, hp: 890 };
  if (species === "siren2026") return { ...card, hp: 1010 };
  if (species === "gloriosa2026") return { ...card, hp: 880 };
  if (species === "valkhazak2026") return { ...card, hp: 1070 };
  if (species === "bakugo2026") return { ...card, hp: 980 };
  if (species === "rakko2026") return { ...card, hp: 970 };
  if (species === "nyxavatar2026") return { ...card, hp: 2800 };
  if (species === "hendrickson2026") return { ...card, hp: 960 };
  if (species === "reze2026") return { ...card, hp: 900 };
  if (species === "deku2026") return { ...card, hp: 1040 };
  if (species === "barboros2026") return { ...card, hp: 1080 };
  if (species === "greynal2026") return { ...card, hp: 1060 };
  if (species === "jorogumo2026") return { ...card, hp: 920 };
  if (species === "gyumei2026") return { ...card, hp: 970 };
  if (species === "chiikabu2026") return { ...card, hp: 850 };
  if (species === "achilles2026") return { ...card, hp: 920 };
  if (species === "golurk2026") return { ...card, hp: 980 };
  if (species === "druddigon2026") return { ...card, hp: 940 };
  if (species === "stunfisk2026") return { ...card, hp: 930 };
  if (species === "conkeldurr2026") return { ...card, hp: 970 };
  if (species === "zeldris2026") return { ...card, hp: 1050 };
  if (species === "meliodas2026") return { ...card, hp: 1060 };
  if (species === "daigo2026") return { ...card, hp: 980 };
  if (species === "yumeko2026") return { ...card, hp: 960 };
  if (species === "momonga2026") return { ...card, hp: 840 };
  if (species === "delmeze2026") return { ...card, hp: 2900 };
  if (species === "aizawa2026") return { ...card, hp: 950 };
  if (species === "demonking2026") return { ...card, hp: 2900 };
  if (species === "mael2026") return { ...card, hp: 1070 };
  if (species === "supreme2026") return { ...card, hp: 2900 };
  if (species === "jelzark2026") return { ...card, hp: 1070 };
  if (species === "barashuna2026") return { ...card, hp: 3000 };
  if (species === "kazuma2026") return { ...card, hp: 880 };
  if (species === "regilrazzo2026") return { ...card, hp: 1090 };
  if (species === "android172026") return { ...card, hp: 970 };
  if (species === "android182026") return { ...card, hp: 960 };
  if (species === "abengane2026") return { ...card, hp: 900 };
  if (species === "ryza2026") return { ...card, hp: 890 };
  if (species === "android162026") return { ...card, hp: 1000 };
  if (species === "cellmax2026") return { ...card, hp: 3000 };
  if (species === "torneko2026") return { ...card, hp: 920 };
  if (species === "ryanhoimin2026") return { ...card, hp: 940 };
  if (species === "heatran") return { ...card, hp: 1040 };
  if (species === "megaheatran") return { ...card, hp: 1070 };
  if (species === "hassan2026") return { ...card, hp: 950 };
  if (species === "mireyu2026") return { ...card, hp: 880 };
  if (species === "biscuit2026") return { ...card, hp: 900 };
  if (species === "morau") return { ...card, hp: 1010 };
  if (species === "netero") return { ...card, hp: 1060 };
  if (species === "lugia")
    return { ...card, hp: 1050 };
  if (species === "kanari")
    return { ...card, hp: 880 };
  if (species === "luida")
    return { ...card, hp: 880 };
  if (species === "poporo")
    return { ...card, hp: 850 };
  if (species === "fuura")
    return { ...card, hp: 860 };
  if (species === "smtjoker")
    return { ...card, hp: 980 };
  if (species === "law")
    return { ...card, hp: 970 };
  if (species === "pica")
    return { ...card, hp: 1050 };
  if (species === "kaido")
    return { ...card, hp: 2800 };
  if (species === "yamato")
    return { ...card, hp: 1020};
  if (species === "lee")
  return { ...card, hp: 920 };
  if (species === "tenten")
    return { ...card, hp: 870 };
  if (species === "gai")
    return { ...card, hp: 1000 };
  if (species === "obito")
    return { ...card, hp: 1050 };
  if (species === "minato")
    return { ...card, hp: 950 };
  if (species === "jiraiya")
    return { ...card, hp: 1050 };
  if (species === "atmatsuri")
    return { ...card, hp: 950 };
  if (species === "smtyuki")
    return { ...card, hp: 1000 };
  // キョダイマックス forms (player specs 2026-12-17):
  // HP pinned exactly as specified, above the normal
  // 800-1100 band.
  const GMAX_HP_PIN = {
    "eternatus-gigantamax": 2700,
    "machamp-gigantamax": 1400,
    "butterfree-gigantamax": 1300,
    "charizard-gigantamax": 1350,
    "blastoise-gigantamax": 1380,
    "venusaur-gigantamax": 1360,
    "kingler-gigantamax": 1320,
    "pikachu-gigantamax": 1250,
    "meowth-gigantamax": 1210,
    "gengar-gigantamax": 1280,
    "lapras-gigantamax": 1400,
    "eevee-gigantamax": 1240,
    "snorlax-gigantamax": 1400,
    "garbodor-gigantamax": 1330,
    "melmetal-gigantamax": 1220,
    "rillaboom-gigantamax": 1340,
    "cinderace-gigantamax": 1310,
    "inteleon-gigantamax": 1290,
    "corviknight-gigantamax": 1350,
    "orbeetle-gigantamax": 1270,
    "drednaw-gigantamax": 1340,
    "coalossal-gigantamax": 1370,
    "flapple-gigantamax": 1260,
    "appletun-gigantamax": 1330,
    "sandaconda-gigantamax": 1320,
    "toxtricity-gigantamax": 1280,
    "centiskorch-gigantamax": 1310,
    "hatterene-gigantamax": 1290,
    "grimmsnarl-gigantamax": 1300,
    "alcremie-gigantamax": 1260,
    "copperajah-gigantamax": 1380,
    "urshifu-rapid-gigantamax": 1330,
    "urshifu-single-gigantamax": 1340,
  };
  if (GMAX_HP_PIN[species] != null)
    return { ...card, hp: GMAX_HP_PIN[species] };
  const finalPin = FINAL_HP_PIN[species];
  if (finalPin != null) {
    const scaled = scalePinnedHp(finalPin, card.rarity);
    return card.hp === scaled ? card : { ...card, hp: scaled };
  }
  const raw = PINNED_RAW_HP[species] ?? card.hp;
  const next = remapRawHp(raw, card.rarity);
  return next === card.hp ? card : { ...card, hp: next };
}
// nda-lr-one-slot-hp1300-v1: 固定・変身前含めLR HPは最大1300。
// 代わりにLRのわざ威力を少し底上げして差を付ける（上限300）。
function remapHpForBalance(card) {
  const c = remapHpForBalanceInner(card);
  if (c.rarity === "lr" || c.hp >= 2500) {
    // nda-grms-20261223: マダラ/六道は指定威力(150/280・300/150)のまま底上げしない
    const sp = c.appearance?.species;
    if (sp === "madara2026" || sp === "madararikudo2026" || sp === "juubi2026" || sp === "subete-ubaune") return { ...c, hp: Math.min(1300, c.hp) }; // juubi威力底上げ除外 nda-kjhgrk-20261223 // nda-subete-ubaune-v1 指定威力298/140のまま底上げしない
    const boost = (p) => p > 0 ? Math.min(300, Math.round(p * 1.12) + 8) : p;
    return { ...c, hp: Math.min(1300, c.hp), skill1Power: boost(c.skill1Power), skill2Power: boost(c.skill2Power) };
  }
  if (c.rarity === "legend") return { ...c, hp: Math.min(1250, c.hp) };
  return c;
}
var PSYCHIC_SPECIES = new Set([
  "abra",
  "kadabra",
  "alakazam",
  "slowpoke",
  "slowbro",
  "drowzee",
  "hypno",
  "exeggcute",
  "exeggutor",
  "starmie",
  "mrmime",
  "gmrmime",
  "jynx",
  "mewtwo",
  "mew",
  "natu",
  "xatu",
  "espeon",
  "slowking",
  "unown",
  "wobbuffet",
  "girafarig",
  "smoochum",
  "lugia",
  "celebi",
  "ralts",
  "kirlia",
  "gardevoir",
  "meditite",
  "medicham",
  "spoink",
  "grumpig",
  "lunatone",
  "solrock",
  "baltoy",
  "claydol",
  "chimecho",
  "wynaut",
  "latias",
  "latios",
  "jirachi",
  "deoxys",
  "chingling",
  "mimejr",
  "uxie",
  "mesprit",
  "azelf",
  "cresselia",
  "woobat",
  "swoobat",
  "sigilyph",
  "gothita",
  "gothorita",
  "gothitelle",
  "solosis",
  "duosion",
  "reuniclus",
  "elgyem",
  "beheeyem",
  "munna",
  "musharna",
  "espurr",
  "meowstic",
  "inkay",
  "malamar",
  "oranguru",
  "bruxish",
  "necrozma",
  "ultranecrozma",
  "indeedee",
  "hatenna",
  "hattrem",
  "hatterene",
  "blipbug",
  "dottler",
  "orbeetle",
  "rellor",
  "rabsca",
  "flittle",
  "espathra",
  "veluza",
  "farigiraf",
  "armarouge",
  "gallade",
  "saiki"
]);
function isPsychicSpecies(species) {
  return species != null && PSYCHIC_SPECIES.has(species);
}
function withPsychicElement(card) {
  if (!isPsychicSpecies(card.appearance.species))
    return card;
  const flipMain = card.elementId === "light" || card.elementId === "normal";
  const flipSub = card.subElementId === "light" || card.subElementId === "normal";
  const flipS1 = card.skill1Element === "light";
  const flipS2 = card.skill2Element === "light";
  if (!flipMain && !flipSub && !flipS1 && !flipS2)
    return card;
  return {
    ...card,
    elementId: flipMain ? "psycho" : card.elementId,
    subElementId: flipSub ? "psycho" : card.subElementId,
    skill1Element: flipS1 ? "psycho" : card.skill1Element,
    skill2Element: flipS2 ? "psycho" : card.skill2Element
  };
}
var GENERIC_ABILITY_POOL = [
  ["ハザードブースト", "状態異常の間、与えるダメージが1.5倍になる。"],
  ["ブーストキャンセル", "ダメージを受けるとき、相手の攻撃力・威力アップ効果を無効化する。"],
  ["フォームブレイク", "変身後・メガシンカした相手へのダメージが2倍になる（オルギア・覚醒には効かない）。"],
  ["ステータスミラー", "状態異常になると、目の前の相手も同じ状態異常になる。"],
  ["アイアンウォール", "全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが20%減り、状態異常にならない。"],
  ["ポイズンハザード", "自分の攻撃は状態異常耐性・無効化を無視する。"],
  ["SPロック", "戦闘開始時、相手は2ターンの間アイテムを使えない。"],
  ["キュアリジェネ", "状態異常が治るとHPが最大HPの1/4回復する。"],
  ["リジェネ", "毎ターン終了時、HPが70回復する。"],
  ["ミスブースト", "攻撃を回避されると、こうげきが3段階上がる。"],
  ["ガードリンク", "自分以外の味方の能力が1段階上がっているごとに、ぼうぎょが上がって受けるダメージが3%減る。"],
  ["ブレイクブースト", "攻撃で相手の能力を1段階下げるたび、自分のこうげきが1段階上がる。"],
  ["ヒールリンク", "味方のHPを回復すると、自分もその半分回復する。"],
  ["フィアブースト", "恐怖状態の間、全能力が3段階上がる。"],
  ["ブレイク耐性", "威力250以上の攻撃を受けたとき、ダメージ後にHPを100回復する。"],
  ["リカバリーハザード", "敵カードがHPを回復するたびに、こうげきが1段階上がる。"],
  ["ドレインバイト", "状態異常をかけるたびに、HPを60回復する。"],
  ["ラストバースト", "HPが0になると、敵全体に150のダメージを与える。"],
  ["パワーレディ", "ダメージを受けるたびに、与えるダメージが1.03倍ずつ上がる。"],
  ["チェイスアタック", "攻撃後に追加で1ダメージを与える。"],
  ["ウィークブースト", "弱点をつかれると、こうげきが最大までアップする。"],
  ["ファーストストライク", "敵カードが全て健在の間、与ダメが30%アップする。"],
  ["フィールドガード", "このカードは場の効果による影響を一切受けない。"],
  ["ロックオン", "すべてのカードの攻撃は必ず命中する。"],
  ["ダメージリミット", "このカードへのダメージは300を上回らない。その代わり回復は200を上回らない。"],
  ["ラストスタンド", "味方で最後のカードになると、与ダメが30%アップし、ぼうぎょが上がって受けるダメージが30%減る。"],
  ["レイトブースト", "3ターン目まで、わざの威力が半減する。3ターン目からわざの威力が1.5倍になる。"],
  ["リバースブースト", "場がリバースになっていると、与ダメが30%アップする。"],
  ["ヘルプレッシャー", "場が冥界になっていると、ぼうぎょが上がって受けるダメージが30%減る。"],
  ["SPブースト", "このカードに影響するアイテムを使用すると、与ダメが30%アップする。"],
  ["ブレイクカウンター", "敵カードによって能力を低下させられると、そのカードに100ダメージを与える。"]
];

// nda-original-ability-200-v1 (2026-12-30 未來「オリジナルカードは
// レアリティごとに200種類アビリティ効果をさらに追加」):
// 主効果20系統（数値がレアリティで強くなる）×副効果10系統の
// 組み合わせで、各レアリティ200種類。説明文はすべてバトル側の
// 定型句パーサが実効する形だけを使う（説明だけの効果は作らない）。
var ORIGINAL_ABILITY_TIER = { normal: 0, rare: 1, sr: 2, ultra: 3, legend: 4, lr: 5 };
function originalAbilityPrimary(t, i) {
  const f = (x) => String(Math.round(x * 100) / 100);
  switch (i % 20) {
    case 0: return ["リジェネ", `毎ターン終了時、HPが${30 + t * 15}回復する。`];
    case 1: return ["ラストバースト", `HPが0になると、敵全体に${60 + t * 30}のダメージを与える。`];
    case 2: return ["ブレイク耐性", `威力${260 - t * 10}以上の攻撃を受けたとき、ダメージ後にHPを${60 + t * 20}回復する。`];
    case 3: return ["ドレインバイト", `状態異常をかけるたびに、HPを${30 + t * 15}回復する。`];
    case 4: return ["ハザードブースト", `状態異常の間、与えるダメージが${f(1.1 + t * 0.1)}倍になる。`];
    case 5: return ["チェイスアタック", `攻撃後に追加で${5 + t * 5}ダメージを与える。`];
    case 6: return ["ファーストストライク", `敵カードが全て健在の間、与ダメが${10 + t * 5}%アップする。`];
    case 7: return ["ラストスタンド", `味方で最後のカードになると、与ダメが${10 + t * 5}%アップし、ぼうぎょが上がって受けるダメージが${10 + t * 4}%減る。`];
    case 8: return ["リバースブースト", `場がリバースになっていると、与ダメが${10 + t * 5}%アップする。`];
    case 9: return ["ヘルプレッシャー", `場が冥界になっていると、ぼうぎょが上がって受けるダメージが${10 + t * 4}%減る。`];
    case 10: return ["ミスブースト", `攻撃を回避されると、こうげきが${1 + (t >= 2 ? 1 : 0) + (t >= 5 ? 1 : 0)}段階上がる。`];
    case 11: return ["SPブースト", `このカードに影響するSPカードを使用すると、与ダメが${10 + t * 5}%アップする。`];
    case 12: return ["ブレイクカウンター", `敵カードによって能力を低下させられると、そのカードに${40 + t * 20}ダメージを与える。`];
    case 13: return ["ガードリンク", `自分以外の味方の能力が1段階上がっているごとに、ぼうぎょが上がって受けるダメージが${2 + t}%減る。`];
    case 14: return ["パワーレディ", `ダメージを受けるたびに、与えるダメージが${f(1.01 + t * 0.01)}倍ずつ上がる。`];
    case 15: return ["キュアリジェネ", `状態異常が治るとHPが最大HPの${10 + t * 4}%回復する。`];
    case 16: return ["アイアンウォール", `全体攻撃を一身に受け、ぼうぎょが上がって受けるダメージが${10 + t * 3}%減り、状態異常にならない。`];
    case 17: return ["フォームブレイク", `変身後・メガシンカした相手へのダメージが${f(1.3 + t * 0.2)}倍になる（オルギア・覚醒には効かない）。`];
    case 18: return ["フィアブースト", `恐怖状態の間、全能力が${1 + (t >= 2 ? 1 : 0) + (t >= 4 ? 1 : 0)}段階上がる。`];
    default: return ["レイトブースト", `${3}ターン目まで、わざの威力が半減する。3ターン目からわざの威力が${f(1.2 + t * 0.1)}倍になる。`];
  }
}
function originalAbilitySecondary(t, j) {
  switch (j % 10) {
    case 0: return ["リカバリーハザード", "敵カードがHPを回復するたびに、こうげきが1段階上がる。"];
    case 1: return ["ブレイクブースト", "攻撃で相手の能力を1段階下げるたび、自分のこうげきが1段階上がる。"];
    case 2: return ["ヒールリンク", "味方のHPを回復すると、自分もその半分回復する。"];
    case 3: return ["ステータスミラー", "状態異常になると、目の前の相手も同じ状態異常になる。"];
    case 4: return ["ポイズンハザード", "自分の攻撃は状態異常耐性・無効化を無視する。"];
    case 5: return ["ブーストキャンセル", "ダメージを受けるとき、相手の攻撃力・威力アップ効果を無効化する。"];
    case 6: return ["SPロック", `戦闘開始時、相手は${1 + (t >= 3 ? 1 : 0)}ターンの間SPカードを使えない。`];
    case 7: return ["フィールドガード", "このカードは場の効果による影響を一切受けない。"];
    case 8: return t >= 3
      ? ["ロックオン", "すべてのカードの攻撃は必ず命中する。"]
      : ["ウィークブースト", "弱点をつかれると、こうげきが最大までアップする。"];
    default: return t >= 4
      ? ["ダメージリミット", "このカードへのダメージは300を上回らない。その代わり回復は200を上回らない。"]
      : ["ミニリジェネ", "毎ターン終了時、HPが20回復する。"];
  }
}
export var ORIGINAL_ABILITY_POOLS = {};
for (const [rarity, t] of Object.entries(ORIGINAL_ABILITY_TIER)) {
  const list = [];
  for (let i = 0; i < 200; i++) {
    const [pn, pd] = originalAbilityPrimary(t, i);
    const [sn, sd] = originalAbilitySecondary(t, Math.floor(i / 20));
    list.push([`${pn}・${sn}`, pd + sd]);
  }
  ORIGINAL_ABILITY_POOLS[rarity] = list;
}
function originalAbilityFor(rarity, rollValue) {
  const list = ORIGINAL_ABILITY_POOLS[rarity] ?? ORIGINAL_ABILITY_POOLS.normal;
  return list[Math.floor(rollValue * list.length) % list.length];
}
// nda-sp-intent-v1: オリジナル側も名前の意図でアビリティ系統を
// 寄せる（主効果20系統のうち意図に合うものから決定的に選ぶ）。
// 固定カード（speciesあり）と個別指定仕様は対象外。
function originalIntentPrimaries(name) {
  const n = String(name ?? "");
  if (/ナイチンゲール|看護|ナース|医師|医者|ドクター|薬剤師|ヒーラー|僧侶|神官|聖女|救急|病院|治療|看病|介護|回復|治癒|手当|癒|ヒール|ケアル|ベホマ|ポーション|薬草|傷薬|秘薬|霊薬|包帯|絆創膏|点滴|輸血|医療|健康|唾液|母乳|涙|薬|かいふく|ちりょう|なおす|きずぐすり/.test(n)) return [0, 2, 15]; // nda-sp-intent-hiragana-v1
  if (/盾|鎧|防具|結界|バリア|シールド|アーマー|鉄壁|防壁|城壁|要塞|防御|守護|守り|護符|お守り|不屈|装甲|頑丈/.test(n)) return [7, 9, 13, 16];
  if (/毒|呪い|病気|ウイルス|細菌|腐敗|疫病|麻痺|凍結|やけど|恐怖|混乱|幻|封印|石化|怨念|祟り/.test(n)) return [3, 4, 18];
  if (/剣|刀|斧|槍|矛|爪|牙|武器|棍棒|ハンマー|槌|鞭|拳|格闘|斬撃|必殺|爆弾|爆発|雷|電撃|サンダー|稲妻|炎|火炎|破壊|粉砕|怪力|筋肉|攻撃/.test(n)) return [1, 5, 6, 14];
  if (/靴|ブーツ|羽|翼|疾風|俊足|韋駄天|ハヤブサ|チーター|疾走|加速|ブースト|スピード|速さ/.test(n)) return [6, 10, 19];
  return null;
}
function originalAbilityForName(name, rarity, rollValue, rollValue2) {
  const primaries = originalIntentPrimaries(name);
  if (!primaries) return originalAbilityFor(rarity, rollValue);
  const list = ORIGINAL_ABILITY_POOLS[rarity] ?? ORIGINAL_ABILITY_POOLS.normal;
  const primary = primaries[Math.floor(rollValue * primaries.length) % primaries.length];
  const secondary = Math.floor(rollValue2 * 10) % 10;
  return list[(primary + secondary * 20) % list.length];
}
function applyGenericMechanics(gen) {
  if (gen.appearance.species)
    return gen;
  let h = 2166136261;
  for (const ch of gen.name) {
    h ^= ch.codePointAt(0) ?? 0;
    h = Math.imul(h, 16777619);
  }
  const roll = (salt) => {
    let x = (h ^ Math.imul(salt, 2654435761)) >>> 0;
    x ^= x >>> 13;
    x = Math.imul(x, 1540483477);
    // nda-original-move-noreact-v1: 符号付き >> だと符号ビットが
    // 自分とXORされて必ず0になり、戻り値が常に0.5未満だった。
    // そのため variant 9〜17 が出ず、わざ2がリフレク等に偏って
    // 「使っても何も起きない」オリジナルが約1割いた。
    x ^= x >>> 15;
    return (x >>> 0) / 4294967296;
  };
  let out = gen;
  if (!out.abilityDesc && roll(6) < 0.06) {
    out = { ...out, abilityName: "覚醒", abilityDesc: `HPが半分以下になると変身し、「${out.name}（覚醒）」の別カードになる（1回のみ）。イラスト・ステータス・アビリティ・わざが変わる。` }; // nda-generic-transform-v1
  }
  // nda-original-ability-200-v1: 共鳴合体は撤廃。アビリティ未定の
  // オリジナルはレアリティ別200種プールから決定的に選ぶ。
  if (!out.abilityDesc) {
    const picked = originalAbilityForName(out.name, out.rarity, roll(2), roll(7)); // nda-sp-intent-v1
    if (picked)
      out = { ...out, abilityName: picked[0], abilityDesc: picked[1] };
  }
  if (!out.skill2Desc && !originalHealOrReviveName(out.skill2Name) && roll(3) < 0.45) { // nda-original-skill-fix-v1 回復・蘇生わざに攻撃系の説明を被せない
    const variant = Math.floor(roll(4) * 18) % 18;
    const statusKinds = ["毒", "凍結", "やけど", "麻痺", "幻"];
    if (variant <= 4) {
      const kind = statusKinds[variant] ?? "毒";
      out = { ...out, skill2Power: Math.min(out.skill2Power, 220), skill2Desc: `${kind}状態の相手への威力が1.5倍になる。` };
    } else if (variant === 5) {
      out = { ...out, skill2Power: Math.min(out.skill2Power, 220), skill2Desc: "こうげきが上がっている相手への威力が1.5倍になる。" };
    } else if (variant === 6) {
      out = { ...out, skill2Desc: "30%で相手を激怒状態にする。" };
    } else if (variant === 7) {
      out = { ...out, skill2Power: 70, skill2Desc: "ランダムな相手へ3回攻撃する。" };
    } else if (variant === 8) {
      out = { ...out, skill2Name: "リフレク", skill2Power: 0, skill2Desc: "このターン自分を攻撃した相手へ、受けたダメージの1.5倍を反射する。使用後は2ターン休む。" };
    } else if (variant === 10) {
      out = { ...out, skill2Name: "道連れの構え", skill2Power: 0, skill2Desc: "このターンに敵カードが自分を倒すと、そのカードを道連れにする。LRには効かない。" };
    } else if (variant === 11) {
      out = { ...out, skill2Power: 260 + Math.floor(roll(8) * 31), skill2Desc: "状態異常の効果を無視して攻撃する。" };
    } else if (variant === 12) {
      const hi = 240 + Math.floor(roll(8) * 41);
      const lo = 150 + Math.floor(roll(9) * 41);
      out = { ...out, skill2Power: hi, skill2Desc: `HPが半分以上のとき威力${hi}、半分以下になると威力${lo}になる。` };
    } else if (variant === 13) {
      out = { ...out, skill2Power: Math.min(out.skill2Power, 240), skill2Desc: "40%の確率で相手の能力アップを自分のものにする。" };
    } else if (variant === 14) {
      out = { ...out, skill2Power: Math.min(out.skill2Power, 250), skill2Desc: "この攻撃は相手の属性相性を無視する。" };
    } else if (variant === 15) {
      out = { ...out, skill2Power: Math.min(out.skill2Power, 240), skill2Desc: "この攻撃で敵カードを倒すと、こうげきが2段階アップし、すばやさも1段階アップする。" };
    } else if (variant === 17) {
      out = { ...out, skill2Power: Math.min(out.skill2Power, 240), skill2Desc: "与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。" };
    } else if (variant === 16) {
      out = { ...out, skill2Name: "天界の祈り", skill2Power: 0, skill2Desc: "場を3ターンの間『天界』にする。天界では回復効果が1.5倍になる。使用後は2ターン休む。" };
    } else {
      const fieldRoll = roll(5);
      out = fieldRoll < 0.25 ? { ...out, skill2Name: "冥界の霧", skill2Power: 0, skill2Desc: "場を3ターンの間『冥界』にする。冥界では回復がダメージになる。使用後は2ターン休む。" } : fieldRoll < 0.5 ? { ...out, skill2Name: "ぎゃくてんせかい", skill2Power: 0, skill2Desc: "場を3ターンの間『リバース』にする。リバースではすばやさの低い順に行動する。使用後は2ターン休む。" } : fieldRoll < 0.75 ? { ...out, skill2Name: "天界の祈り", skill2Power: 0, skill2Desc: "場を3ターンの間『天界』にする。天界では回復効果が1.5倍になる。使用後は2ターン休む。" } : { ...out, skill2Name: "ソニックペナルティ", skill2Power: 160, skill2Desc: "すばやさが最も高いカードへダメージを与える（敵味方問わない）。使用後は1ターン休む。" };
    }
  }
  return out;
}
function fallbackSkillDesc(skillName) {
  if (/蘇生|復活/.test(skillName))
    return /全体|全員|みんな/.test(skillName) ? "倒れた味方全員をHP半分で蘇生する。代償に自分のHPが1になる。" : "倒れた味方1人をHP半分で蘇生する。クールタイム1ターン。"; // nda-original-skill-fix-v1
  if (/回復|癒|手当|治癒|ヒール|加護|祈り|祝福|慈愛|恵み|再生|息吹|守護/.test(skillName)) { // nda-heal-ability-name-v1
    return /全体|嵐/.test(skillName) ? "味方全体のHPを回復する。" : "味方1人のHPを回復する。";
  }
  return /全体|嵐/.test(skillName) ? `${skillName}で敵全体を打つ。` : `${skillName}で敵1体を打つ。`;
}
var FALLBACK_ABILITY_DESCS = [
  "攻撃後に追加で1ダメージを与える。",
  "味方で最後のカードになると、与ダメが30%アップし、ぼうぎょが上がって受けるダメージが30%減る。",
  "敵カードが全て健在の間、与ダメが30%アップする。",
  "場が冥界になっていると、ぼうぎょが上がって受けるダメージが30%減る。"
];
function ensureCardDescriptions(card) {
  if (card.classId === "item")
    return card;
  const out = { ...card };
  if (!out.skill1Desc)
    out.skill1Desc = fallbackSkillDesc(out.skill1Name);
  if (out.skill2Name && !out.skill2Desc)
    out.skill2Desc = fallbackSkillDesc(out.skill2Name);
  if (!out.abilityName || !out.abilityDesc) {
    let h = 0;
    for (const ch of out.name)
      h = h * 31 + ch.codePointAt(0) >>> 0;
    if (!out.abilityName)
      out.abilityName = `${out.name.replace(/（[^）]*）/g, "")}の意地`;
    if (!out.abilityDesc)
      out.abilityDesc = FALLBACK_ABILITY_DESCS[h % FALLBACK_ABILITY_DESCS.length];
  }
  return out;
}

// nda-original-skill-fix-v1 (未來2026-12-29): オリジナル生成カードの
// わざ不整合を生成・保存・読み込みで一貫して直す。
// - 回復・蘇生は名前リストに無い新しい名前（手当て・癒し・復活の光等）
//   でも単体/全体の味方対象にし、近/遠つきの敵攻撃に落とさない。
// - 条件を満たさないと永遠に使えない説明（状態異常中のみ等）や、
//   威力なしで実効経路の無い説明だけのわざは、選んだら必ず実効する
//   形へ寄せる。固定カード（speciesあり）とSPカードは対象外。
function originalHealOrReviveName(skillName) {
  return /回復|ヒール|癒|手当|治癒|治療|看病|ケア|ベホマ|ケアル|包帯|蘇生|復活|加護|祈り|祝福|慈愛|恵み|再生|息吹|守護/.test(skillName ?? ""); // nda-heal-ability-name-v1 月の加護等の回復名に敵向け効果を付けない
}
var ORIGINAL_GATED_SKILL_NAMES = new Set(["二天一流", "花京院の魂を賭けるぜ", "エンペラータイム"]);
function normalizeOriginalSkill(skillName, skillPower, skillDesc) {
  let name = String(skillName ?? "").trim();
  if (!name) return { name, power: skillPower, desc: skillDesc };
  if (ORIGINAL_GATED_SKILL_NAMES.has(name)) name = `${name}・改`; // 固定キャラ専用ゲートに引っかけて使えなくしない
  const desc = String(skillDesc ?? "").trim();
  const power = Number.isFinite(skillPower) ? Math.round(skillPower) : 0;
  const descDamage = /(敵|相手)[^。]{0,28}(ダメージ|攻撃する|攻撃し|を打つ|を斬|を撃|与える)/.test(desc);
  const nameRevive = /蘇生|復活|よみがえ|生き返/.test(name);
  const descRevive = !descDamage && /(倒れた味方|味方[^。]{0,20}(蘇生|復活)|蘇生する|復活させる)/.test(desc);
  const allScope = /全体|全員|みんな/.test(name) || /味方全体|味方全員|パーティ全体|全体回復|全体蘇生|倒れた味方全員/.test(desc);
  if ((nameRevive && !descDamage) || descRevive) { // nda-original-skill-fix-v1 敵ダメージ明記の吸収系は攻撃のまま
    return {
      name,
      power: 0,
      desc: allScope
        ? "倒れた味方全員をHP半分で蘇生する。代償に自分のHPが1になる。"
        : "倒れた味方1人をHP半分で蘇生する。クールタイム1ターン。",
    };
  }
  if (name === "天界の祈り" || /場を3ターンの間/.test(desc)) return { name, power, desc }; // nda-heal-ability-name-v1 場設置は回復名でも場のまま
  const nameHeal = /回復|ヒール|癒|手当|治癒|治療|看病|ケア|ベホマ|ケアル|包帯|加護|祈り|祝福|慈愛|恵み|再生|息吹|守護/.test(name); // nda-heal-ability-name-v1
  const descHeal = !descDamage && (/(味方|自分|パーティ|仲間)[^。]{0,28}(回復|治癒|癒)/.test(desc) || /HPを回復|HPが回復|回復する|回復させる/.test(desc));
  if ((nameHeal && !descDamage) || descHeal) {
    const healAll = allScope || /嵐/.test(name);
    return {
      name,
      power: power > 0 ? Math.max(60, Math.min(300, power)) : healAll ? 150 : 180,
      desc: healAll ? "味方全体のHPを回復する。" : "味方1人のHPを回復する。",
    };
  }
  // ここから攻撃・補助わざ。発動条件で止まる説明は外し、常に実効させる。
  let nextDesc = desc
    .replace(/状態異常にかかっているときのみ使用できる。状態異常の効果を無視する。/g, "状態異常の効果を無視して攻撃する。")
    .replace(/[^。]*(ときのみ使用できる|場合のみ使用できる|でなければ使えない|でなければ使用できない)[^。]*。/g, "")
    .trim();
  const recognizedPowerless =
    name === "リフレク" || name === "道連れの構え" || name === "冥界の霧" || name === "ぎゃくてんせかい" || name === "天界の祈り" ||
    /場を3ターンの間|受けたダメージの1\.5倍を反射|道連れにする/.test(nextDesc);
  if (power <= 0 && !recognizedPowerless) {
    // 威力なしで実効経路の無い説明だけのわざは、攻撃として必ず当てる。
    return { name, power: 170, desc: `${name}で敵1体を攻撃する。` };
  }
  if (power > 0 && nextDesc && !descDamage && /(味方|自分)[^。]{0,28}(上がる|上昇|解除|守る)/.test(nextDesc) && !/状態の相手|相手への威力|確率で相手|敵カードを倒すと/.test(nextDesc)) {
    // 味方補助の説明だけなのに敵攻撃として処理される不整合を直す。
    nextDesc = `${name}で敵1体を攻撃する。`;
  }
  if (!nextDesc) nextDesc = fallbackSkillDesc(name);
  return { name, power: Math.min(300, power), desc: nextDesc };
}
function normalizeOriginalSkills(gen) {
  if (!gen || gen.appearance?.species || gen.classId === "item") return gen;
  const s1 = normalizeOriginalSkill(gen.skill1Name, gen.skill1Power, gen.skill1Desc);
  let s2 = gen.skill2Name ? normalizeOriginalSkill(gen.skill2Name, gen.skill2Power, gen.skill2Desc) : null;
  // nda-original-skill2-all-v1 (2026-12-30 未來「わざ2の威力が
  // 100〜130そこらなのに近単とかいう弱い技が多い。せめて全体
  // 攻撃にしてあげて」): 低威力（140以下）の攻撃わざ2は全体攻撃
  // にする。回復・蘇生・ランダム多段・反射・道連れ・場設置は除外。
  // 説明文の「敵全体」で表示・バトル判定とも全体になる。
  if (s2 && s2.power > 0 && s2.power <= 140
      && !originalHealOrReviveName(s2.name)
      && !/敵全体|相手全体|ランダムな相手|回攻撃|反射|道連れ|場を3ターンの間/.test(s2.desc)) {
    let d = s2.desc.replace(/敵1体/g, "敵全体").replace(/相手1体/g, "相手全体");
    if (!/敵全体|相手全体/.test(d)) d = `敵全体を攻撃する。${d}`;
    s2 = { ...s2, desc: d };
  }
  // nda-original-ability-200-v1: 共鳴合体は撤廃。所持済み・台帳・
  // QRの旧カードも読み込み時にレアリティ別プールへ置き換える。
  let abilityName = gen.abilityName;
  let abilityDesc = gen.abilityDesc;
  if (abilityName === "共鳴合体" || /味方が場にいると合体し/.test(abilityDesc ?? "")) {
    let h = 2166136261;
    for (const ch of gen.name) { h ^= ch.codePointAt(0) ?? 0; h = Math.imul(h, 16777619); }
    const picked = originalAbilityFor(gen.rarity, ((h >>> 0) % 10000) / 10000);
    if (picked) { abilityName = picked[0]; abilityDesc = picked[1]; }
  }
  if (abilityDesc) abilityDesc = abilityDesc.replace(/変身後・合体後・メガシンカ/g, "変身後・メガシンカ");
  // nda-heal-ability-name-v1 (未來2027-01-01「オリカのアビリティは
  // 説明的ではなく直観的な名前に」): 所持済みオリカの旧アビリティ名も
  // 読み込み時に直観名へ置き換える（効果説明は不変）。
  if (abilityName) {
    const RENAMED = { "逆境の闘志":"ハザードブースト","看破の構え":"ブーストキャンセル","変身狩り":"フォームブレイク","共鳴する呪い":"ステータスミラー","守護の壁":"アイアンウォール","浸透する毒気":"ポイズンハザード","商売封じ":"SPロック","快癒の息吹":"キュアリジェネ","大地の恵み":"リジェネ","空振りの怒り":"ミスブースト","絆の守り":"ガードリンク","弱体化の快感":"ブレイクブースト","慈愛の心":"ヒールリンク","恐怖の覚醒":"フィアブースト","大技返しの再生":"ブレイク耐性","回復への嫉妬":"リカバリーハザード","蝕みの吸収":"ドレインバイト","死出の爆発":"ラストバースト","被弾の蓄積":"パワーレディ","追撃の爪":"チェイスアタック","弱点の怒り":"ウィークブースト","序盤の猛攻":"ファーストストライク","場に染まらぬ心":"フィールドガード","必中の眼":"ロックオン","不壊の上限":"ダメージリミット","最後の意地":"ラストスタンド","遅咲きの力":"レイトブースト","逆転の追い風":"リバースブースト","冥界の加護":"ヘルプレッシャー","道具使いの心得":"SPブースト","弱体化への報復":"ブレイクカウンター","大地の息吹":"リジェネ","爆ぜる魂":"ラストバースト","嫉妬の炎":"リカバリーハザード","小さな再生":"ミニリジェネ" };
    abilityName = abilityName.split("・").map((part) => RENAMED[part] ?? part).join("・");
  }
  return {
    ...gen,
    abilityName, abilityDesc,
    skill1Name: s1.name, skill1Power: s1.power, skill1Desc: s1.desc,
    ...(s2 ? { skill2Name: s2.name, skill2Power: s2.power, skill2Desc: s2.desc } : {}),
  };
}
// nda-world-unique-owner-v1: 固定名でもオリジナルとして生成する
// 完全パイプライン（能力・説明・HP帯・わざ正規化つき）。
function generateOriginalCard(rawName) {
  const card = normalizeOriginalSkills(ensureCardDescriptions(applyGenericMechanics(remapHpForBalance(withPsychicElement(generateOriginalFromName(rawName))))));
  return stripCardTextFields({ ...card, rarity: normalizeRarity(card.rarity) });
}
function generateFromName(rawName) {
  const card = normalizeOriginalSkills(ensureCardDescriptions(applyGenericMechanics(remapHpForBalance(withPsychicElement(generateFromNameInner(rawName)))))); // nda-original-skill-fix-v1
  // nda-sp-abolish-v1: only N/R/SR/SSR/UR/LR ever leave here.
  return stripCardTextFields({ ...card, rarity: normalizeRarity(card.rarity) }); // nda-internal-text-strip-v1
}

// generateFromNameInner is exported for scripts/check-data.mjs
// only: the automatic data checker inspects the raw definition
// (before HP remapping and description fallback filling) so it
// can report missing ability/skill descriptions in the source
// tables. Game code must keep using generateFromName.
export { canonicalNameFor, applySushiDesign, applyGenericMechanics, generateFromName, generateFromNameInner, generateOriginalFromName, generateOriginalCard, fallbackSkillDesc, isPsychicSpecies, randomEnemyName, SPECIAL_ENEMY_NAMES, ensureCardDescriptions, normalizeOriginalSkills, normalizeOriginalSkill };
