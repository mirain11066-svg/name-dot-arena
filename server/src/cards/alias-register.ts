// @ts-nocheck
// 別名の正規名登録
// カードデータ（作品別ファイル。旧 generate.ts L58777-L59239）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import {
AIPOM_NAMES, AMBIPOM_NAMES, AMPHAROS_NAMES, ARIADOS_NAMES, AZUMARILL_NAMES, BAYLEEF_NAMES,
BELLOSSOM_NAMES, BLASTOISE_NAMES, BLISSEY_NAMES, CELEBI_NAMES, CHARIZARD_NAMES, CHARMANDER_NAMES,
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
TYROGUE_NAMES, UMBREON_NAMES, UNOWN_NAMES, URSALUNA_NAMES, URSARING_NAMES, VENUSAUR_NAMES,
WARTORTLE_NAMES, WEAVILE_NAMES, WOBBUFFET_NAMES, WOOPER_NAMES, WYRDEER_NAMES, XATU_NAMES,
YANMA_NAMES, YANMEGA_NAMES
} from "./pokemon";
import { MATEO_NAMES } from "./pokemon-5";
import {
NJANGE_NAMES, NJHARU_NAMES, NJLIZE_NAMES, NJSALOME_NAMES, NJSARA_NAMES, NJTOKO_NAMES,
P3AKINARI_NAMES, P3BEBE_NAMES, P3CHIDORI_NAMES, P3CHIHIRO_NAMES, P3JIN_NAMES, P3KAZUSHI_NAMES,
P3KEISUKE_NAMES, P3KENJI_NAMES, P3MAMORU_NAMES, P3NOZOMI_NAMES, P3PHAROS_NAMES, P3TAKAYA_NAMES,
P3TORIUMI_NAMES, P3YUKO_NAMES
} from "./batch-041";
import {
IGGIHUN_NAMES, P3BUNKICHI_NAMES, P3MAIKO_NAMES, P3MITSUKO_NAMES, P3MUTATSU_NAMES,
P3TANAKA_NAMES, P3YKO_NAMES, P4AI_NAMES, P4AMENOSAGIRI_NAMES, P4AYANE_NAMES, P4DAISUKE_NAMES,
P4ERI_NAMES, P4FOX_NAMES, P4IZANAMI_NAMES, P4KASHIWAGI_NAMES, P4KOU_NAMES, P4MAYUMI_NAMES,
P4NAMATAME_NAMES, P4NAOKI_NAMES, P4SAYOKO_NAMES
} from "./batch-042";
import {
BRTUNG_NAMES, IGALI_NAMES, IGDAEHO_NAMES, IGDEOKSU_NAMES, IGFRONTMAN_NAMES,
IGGEUMJA_NAMES, IGGYEONGSEOK_NAMES, IGHYUNJU_NAMES, IGILNAM_NAMES, IGJEONGDAE_NAMES,
IGJIYEONG_NAMES, IGJUNHO_NAMES, IGMEONGGI_NAMES, IGMINYEO_NAMES, IGNOEUL_NAMES, IGSAEBYEOK_NAMES,
IGSANGWOO_NAMES, IGSEMI_NAMES, IGTHANOS_NAMES, IGYONGSIK_NAMES
} from "./batch-043";
import {
BRBALLERINA_NAMES, BRBOMBARDIRO_NAMES, BRBOMBOMBINI_NAMES, BRBONECA_NAMES,
BRCAPPUCCINO_NAMES, BRFRIGO_NAMES, BRGARAM_NAMES, BRLIRILI_NAMES, BRORCALERO_NAMES,
BRPATAPIM_NAMES, BRSIGMA_NAMES, BRTRALALERO_NAMES, BRTRALALITA_NAMES, BRTRIPPI_NAMES,
TTEDWARD_NAMES, TTGORDON_NAMES, TTHENRY_NAMES, TTJAMES_NAMES, TTPERCY_NAMES, TTTHOMAS_NAMES
} from "./batch-044";
import {
HBRAINA_NAMES, HBRAKARI_NAMES, HBRBON_NAMES, HBRCHIE_NAMES, HBRERIKA_NAMES,
HBRFUBUKI_NAMES, HBRHISAME_NAMES, HBRICHIGO_NAMES, HBRIROHA_NAMES, HBRKANATA_NAMES,
HBRKAREN_NAMES, HBRKOZUE_NAMES, HBRMEGUMI_NAMES, HBRMIKO_NAMES, HBRMION_NAMES, HBRMISATO_NAMES,
HBRMIYA_NAMES, HBRMONAKA_NAMES, HBRRISA_NAMES, HBRRUKA_NAMES, HBRSATOMI_NAMES, HBRSEIKA_NAMES,
HBRSEIRA_NAMES, HBRSUMOMO_NAMES, HBRTAMA_NAMES, HBRTSUKASA_NAMES, HBRYAYOI_NAMES, HBRYUINA_NAMES,
HBRYUKI_NAMES, SPTAGENT3_NAMES, SPTAGENT4_NAMES, SPTAGENT8_NAMES, SPTATARIME_NAMES,
SPTBUKICHI_NAMES, SPTDJTAKOWASA_NAMES, SPTDOWNY_NAMES, SPTKOJAKE_NAMES, SPTKUMA_NAMES,
SPTPARUKO_NAMES, SPTTAKOWASA_NAMES
} from "./batch-059";
import {
AAASOGI_NAMES, AABARAN_NAMES, AADOBINBO_NAMES, AAGALACTICA_NAMES, AAGINA_NAMES,
AAHOLMES_NAMES, AAIRIS_NAMES, AAJUDGE_NAMES, AANAYUTA_NAMES, AARAYFA_NAMES, AASUSATO_NAMES,
AAVANZIEKS_NAMES, TWEBEAT_NAMES, TWEHANEKOMA_NAMES, TWEKARIYA_NAMES, TWEMINAMIMOTO_NAMES,
TWENEKU_NAMES, TWERHYME_NAMES, TWESHIKI_NAMES, TWEYOSHUA_NAMES
} from "./batch-071";
import { B159_CARDS } from "./batch-159";
import { B160_CARDS } from "./batch-160";
import { B161_CARDS } from "./batch-161";
import { B164_CARDS } from "./batch-164";
import { B165_CARDS } from "./batch-165";
import { B166_CARDS } from "./batch-166";
import { B167_CARDS } from "./batch-167";
import { B168_CARDS } from "./batch-168";
import { B169_CARDS } from "./batch-169";
import { B170_CARDS } from "./batch-170";
import { ARAICHU_NAMES, CARNIVINE_NAMES, MELMETAL_NAMES, MELTAN_NAMES, YAKUMOREISO_NAMES } from "./meltan";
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
WURMPLE_NAMES, WYNAUT_NAMES, ZANGOOSE_NAMES, ZIGZAGOON_NAMES
} from "./pokemon-6";
import { AVULPIX_NAMES, NIDORANF_NAMES, NIDORANM_NAMES } from "./pokemon-22";
import { KRABBY_NAMES, STEELIX_NAMES } from "./pokemon-23";
import { HUNTER_NAMES, NANA_NAMES } from "./pokemon-29";
import {
BUCHINYAN_NAMES, DUO_NAMES, ENDERDRAGON_NAMES, FUTON_NAMES, GON_NAMES, HANJOU_NAMES,
JIBANYAN_NAMES, JOTARO_NAMES, KAKYOIN_NAMES, KEITA_NAMES, MOKOU_NAMES, TAKADA_NAMES,
TERRAKION_NAMES, WHISPER_NAMES
} from "./pokemon-30";

// Alias → canonical name: every fixed character's alias list
// starts with its canonical name, and summoning by any alias
// summons that one character under the canonical name (the
// ハンターハンター summon yields the ゴン card, a スタープラチナ
// summon the 空条承太郎 card), so the same character can never
// enter the collection twice under two different names.
export const ALIAS_CANONICAL: Record<string, string> = {};
for (const list of [
  IVYSAUR_NAMES,
  VENUSAUR_NAMES,
  CHARMANDER_NAMES,
  CHARMELEON_NAMES,
  CHARIZARD_NAMES,
  TREECKO_NAMES,
  GROVYLE_NAMES,
  SCEPTILE_NAMES,
  TORCHIC_NAMES,
  COMBUSKEN_NAMES,
  BLAZIKEN_NAMES,
  MUDKIP_NAMES,
  MARSHTOMP_NAMES,
  SWAMPERT_NAMES,
  POOCHYENA_NAMES,
  MIGHTYENA_NAMES,
  ZIGZAGOON_NAMES,
  LINOONE_NAMES,
  GZIGZAGOON_NAMES,
  GLINOONE_NAMES,
  OBSTAGOON_NAMES,
  WURMPLE_NAMES,
  SILCOON_NAMES,
  BEAUTIFLY_NAMES,
  CASCOON_NAMES,
  DUSTOX_NAMES,
  LOTAD_NAMES,
  LOMBRE_NAMES,
  LUDICOLO_NAMES,
  SEEDOT_NAMES,
  NUZLEAF_NAMES,
  SHIFTRY_NAMES,
  TAILLOW_NAMES,
  SWELLOW_NAMES,
  WINGULL_NAMES,
  PELIPPER_NAMES,
  RALTS_NAMES,
  KIRLIA_NAMES,
  GARDEVOIR_NAMES,
  GALLADE_NAMES,
  SURSKIT_NAMES,
  MASQUERAIN_NAMES,
  SHROOMISH_NAMES,
  BRELOOM_NAMES,
  SLAKOTH_NAMES,
  VIGOROTH_NAMES,
  SLAKING_NAMES,
  NINCADA_NAMES,
  NINJASK_NAMES,
  SHEDINJA_NAMES,
  WHISMUR_NAMES,
  LOUDRED_NAMES,
  EXPLOUD_NAMES,
  MAKUHITA_NAMES,
  HARIYAMA_NAMES,
  AZURILL_NAMES,
  NOSEPASS_NAMES,
  PROBOPASS_NAMES,
  SKITTY_NAMES,
  DELCATTY_NAMES,
  SABLEYE_NAMES,
  MAWILE_NAMES,
  ARON_NAMES,
  LAIRON_NAMES,
  AGGRON_NAMES,
  MEDITITE_NAMES,
  MEDICHAM_NAMES,
  ELECTRIKE_NAMES,
  MANECTRIC_NAMES,
  PLUSLE_NAMES,
  MINUN_NAMES,
  VOLBEAT_NAMES,
  ILLUMISE_NAMES,
  ROSELIA_NAMES,
  ROSERADE_NAMES,
  GULPIN_NAMES,
  SWALOT_NAMES,
  CARVANHA_NAMES,
  SHARPEDO_NAMES,
  WAILMER_NAMES,
  WAILORD_NAMES,
  NUMEL_NAMES,
  CAMERUPT_NAMES,
  TORKOAL_NAMES,
  SPOINK_NAMES,
  GRUMPIG_NAMES,
  SPINDA_NAMES,
  TRAPINCH_NAMES,
  VIBRAVA_NAMES,
  FLYGON_NAMES,
  CACNEA_NAMES,
  CACTURNE_NAMES,
  SWABLU_NAMES,
  ALTARIA_NAMES,
  ZANGOOSE_NAMES,
  SEVIPER_NAMES,
  LUNATONE_NAMES,
  SOLROCK_NAMES,
  BARBOACH_NAMES,
  WHISCASH_NAMES,
  CORPHISH_NAMES,
  CRAWDAUNT_NAMES,
  BALTOY_NAMES,
  CLAYDOL_NAMES,
  LILEEP_NAMES,
  CRADILY_NAMES,
  ANORITH_NAMES,
  ARMALDO_NAMES,
  FEEBAS_NAMES,
  MILOTIC_NAMES,
  CASTFORM_NAMES,
  KECLEON_NAMES,
  SHUPPET_NAMES,
  BANETTE_NAMES,
  DUSKULL_NAMES,
  DUSCLOPS_NAMES,
  DUSKNOIR_NAMES,
  TROPIUS_NAMES,
  CHIMECHO_NAMES,
  ABSOL_NAMES,
  WYNAUT_NAMES,
  SNORUNT_NAMES,
  GLALIE_NAMES,
  FROSLASS_NAMES,
  SPHEAL_NAMES,
  SEALEO_NAMES,
  WALREIN_NAMES,
  CLAMPERL_NAMES,
  HUNTAIL_NAMES,
  GOREBYSS_NAMES,
  RELICANTH_NAMES,
  LUVDISC_NAMES,
  BAGON_NAMES,
  SHELGON_NAMES,
  SALAMENCE_NAMES,
  BELDUM_NAMES,
  METANG_NAMES,
  REGIROCK_NAMES,
  REGICE_NAMES,
  REGISTEEL_NAMES,
  LATIAS_NAMES,
  LATIOS_NAMES,
  KYOGRE_NAMES,
  GROUDON_NAMES,
  RAYQUAZA_NAMES,
  JIRACHI_NAMES,
  REGIELEKI_NAMES, // nda-regieleki-fixed-v1
  REGIDRAGO_NAMES, // nda-regidrago-fixed-v1
  OGERPON_TEAL_NAMES, OGERPON_WELLSPRING_NAMES, OGERPON_HEARTHFLAME_NAMES, OGERPON_CORNERSTONE_NAMES, // nda-ogerpon-masks-v1
  DEOXYS_NAMES,
  MATEO_NAMES,
  SQUIRTLE_NAMES,
  WARTORTLE_NAMES,
  BLASTOISE_NAMES,
  CHIKORITA_NAMES,
  BAYLEEF_NAMES,
  MEGANIUM_NAMES,
  CYNDAQUIL_NAMES,
  QUILAVA_NAMES,
  TYPHLOSION_NAMES,
  TOTODILE_NAMES,
  CROCONAW_NAMES,
  FERALIGATR_NAMES,
  SENTRET_NAMES,
  FURRET_NAMES,
  HOOTHOOT_NAMES,
  NOCTOWL_NAMES,
  LEDYBA_NAMES,
  LEDIAN_NAMES,
  SPINARAK_NAMES,
  ARIADOS_NAMES,
  CROBAT_NAMES,
  CHINCHOU_NAMES,
  LANTURN_NAMES,
  PICHU_NAMES,
  CLEFFA_NAMES,
  IGGLYBUFF_NAMES,
  TOGEPI_NAMES,
  TOGETIC_NAMES,
  TOGEKISS_NAMES,
  NATU_NAMES,
  XATU_NAMES,
  MAREEP_NAMES,
  FLAAFFY_NAMES,
  AMPHAROS_NAMES,
  BELLOSSOM_NAMES,
  MARILL_NAMES,
  AZUMARILL_NAMES,
  SUDOWOODO_NAMES,
  POLITOED_NAMES,
  HOPPIP_NAMES,
  SKIPLOOM_NAMES,
  JUMPLUFF_NAMES,
  AIPOM_NAMES,
  AMBIPOM_NAMES,
  SUNKERN_NAMES,
  SUNFLORA_NAMES,
  YANMA_NAMES,
  YANMEGA_NAMES,
  WOOPER_NAMES,
  PWOOPER_NAMES,
  QUAGSIRE_NAMES,
  ESPEON_NAMES,
  UMBREON_NAMES,
  MURKROW_NAMES,
  HONCHKROW_NAMES,
  SLOWKING_NAMES,
  GSLOWKING_NAMES,
  MISDREAVUS_NAMES,
  MISMAGIUS_NAMES,
  UNOWN_NAMES,
  WOBBUFFET_NAMES,
  GIRAFARIG_NAMES,
  FARIGIRAF_NAMES,
  PINECO_NAMES,
  FORRETRESS_NAMES,
  DUNSPARCE_NAMES,
  DUDUNSPARCE_NAMES,
  GLIGAR_NAMES,
  GLISCOR_NAMES,
  STEELIX_NAMES,
  SNUBBULL_NAMES,
  GRANBULL_NAMES,
  QWILFISH_NAMES,
  HQWILFISH_NAMES,
  OVERQWIL_NAMES,
  SCIZOR_NAMES,
  SHUCKLE_NAMES,
  HERACROSS_NAMES,
  SNEASEL_NAMES,
  HSNEASEL_NAMES,
  WEAVILE_NAMES,
  TEDDIURSA_NAMES,
  URSARING_NAMES,
  URSALUNA_NAMES,
  SLUGMA_NAMES,
  MAGCARGO_NAMES,
  SWINUB_NAMES,
  PILOSWINE_NAMES,
  MAMOSWINE_NAMES,
  CORSOLA_NAMES,
  GCORSOLA_NAMES,
  REMORAID_NAMES,
  OCTILLERY_NAMES,
  DELIBIRD_NAMES,
  MANTINE_NAMES,
  SKARMORY_NAMES,
  HOUNDOUR_NAMES,
  HOUNDOOM_NAMES,
  KINGDRA_NAMES,
  PHANPY_NAMES,
  DONPHAN_NAMES,
  PORYGON2_NAMES,
  PORYGONZ_NAMES,
  STANTLER_NAMES,
  WYRDEER_NAMES,
  SMEARGLE_NAMES,
  TYROGUE_NAMES,
  HITMONTOP_NAMES,
  SMOOCHUM_NAMES,
  ELEKID_NAMES,
  MAGBY_NAMES,
  MILTANK_NAMES,
  BLISSEY_NAMES,
  RAIKOU_NAMES,
  ENTEI_NAMES,
  SUICUNE_NAMES,
  LARVITAR_NAMES,
  PUPITAR_NAMES,
  TYRANITAR_NAMES,
  LUGIA_NAMES,
  KANARI_NAMES,
  HOOH_NAMES,
  CELEBI_NAMES,
  HUNTER_NAMES,
  NANA_NAMES,
  TERRAKION_NAMES,
  DUO_NAMES,
  JIBANYAN_NAMES,
  WHISPER_NAMES,
  BUCHINYAN_NAMES,
  KEITA_NAMES,
  FUTON_NAMES,
  MOKOU_NAMES,
  ENDERDRAGON_NAMES,
  HANJOU_NAMES,
  TAKADA_NAMES,
  JOTARO_NAMES,
  KAKYOIN_NAMES,
  GON_NAMES,
  NIDORANF_NAMES,
  NIDORANM_NAMES,
  AVULPIX_NAMES,
  // バッチ41: ふりがな・フリガナ・中黒なし表記でも
  // 正規名のカードとして召喚する。
  NJHARU_NAMES, NJSARA_NAMES, NJSALOME_NAMES, NJANGE_NAMES,
  NJTOKO_NAMES, NJLIZE_NAMES, P3TAKAYA_NAMES, P3JIN_NAMES,
  P3CHIDORI_NAMES, P3PHAROS_NAMES, P3TORIUMI_NAMES,
  P3KENJI_NAMES, P3YUKO_NAMES, P3KAZUSHI_NAMES,
  P3CHIHIRO_NAMES, P3KEISUKE_NAMES, P3BEBE_NAMES,
  P3NOZOMI_NAMES, P3MAMORU_NAMES, P3AKINARI_NAMES,
  // バッチ42: ふりがな・フリガナ・中黒なし表記でも
  // 正規名のカードとして召喚する。
  P3MAIKO_NAMES, P3BUNKICHI_NAMES, P3MITSUKO_NAMES,
  P3MUTATSU_NAMES, P3TANAKA_NAMES, P3YKO_NAMES,
  P4KASHIWAGI_NAMES, P4NAOKI_NAMES, P4AI_NAMES,
  P4DAISUKE_NAMES, P4KOU_NAMES, P4AYANE_NAMES,
  P4SAYOKO_NAMES, P4ERI_NAMES, P4FOX_NAMES,
  P4MAYUMI_NAMES, P4NAMATAME_NAMES, P4AMENOSAGIRI_NAMES,
  P4IZANAMI_NAMES, IGGIHUN_NAMES,
  // バッチ43: ふりがな・フリガナ・中黒なし表記でも
  // 正規名のカードとして召喚する。
  IGSANGWOO_NAMES, IGSAEBYEOK_NAMES, IGILNAM_NAMES,
  IGDEOKSU_NAMES, IGMINYEO_NAMES, IGALI_NAMES,
  IGJIYEONG_NAMES, IGJUNHO_NAMES, IGFRONTMAN_NAMES,
  IGMEONGGI_NAMES, IGHYUNJU_NAMES, IGYONGSIK_NAMES,
  IGGEUMJA_NAMES, IGDAEHO_NAMES, IGNOEUL_NAMES,
  IGGYEONGSEOK_NAMES, IGJEONGDAE_NAMES, IGSEMI_NAMES,
  IGTHANOS_NAMES, BRTUNG_NAMES,
  // バッチ44: ふりがな・フリガナ・中黒なし表記でも
  // 正規名のカードとして召喚する。
  BRTRALALERO_NAMES, BRBOMBARDIRO_NAMES, BRBALLERINA_NAMES,
  BRCAPPUCCINO_NAMES, BRPATAPIM_NAMES, BRBONECA_NAMES,
  BRLIRILI_NAMES, BRTRIPPI_NAMES, BRFRIGO_NAMES,
  BRBOMBOMBINI_NAMES, BRSIGMA_NAMES, BRGARAM_NAMES,
  BRORCALERO_NAMES, BRTRALALITA_NAMES, TTTHOMAS_NAMES,
  TTEDWARD_NAMES, TTHENRY_NAMES, TTGORDON_NAMES,
  TTJAMES_NAMES, TTPERCY_NAMES,
  // バッチ59・60: ふりがな・フリガナ・中黒なし表記でも
  // 正規名のカードとして召喚する。
  HBRSEIKA_NAMES, HBRKOZUE_NAMES, HBRBON_NAMES, HBRSEIRA_NAMES,
  HBRMIKO_NAMES, HBRYAYOI_NAMES, HBRYUINA_NAMES, HBRMONAKA_NAMES,
  HBRMIYA_NAMES, HBRCHIE_NAMES, HBRHISAME_NAMES, HBRSATOMI_NAMES,
  HBRMISATO_NAMES, HBRIROHA_NAMES, HBRFUBUKI_NAMES, HBRRISA_NAMES,
  HBRAKARI_NAMES, HBRAINA_NAMES, HBRKANATA_NAMES, HBRMION_NAMES,
  SPTATARIME_NAMES, SPTTAKOWASA_NAMES, SPTDJTAKOWASA_NAMES, SPTKUMA_NAMES,
  SPTDOWNY_NAMES, SPTBUKICHI_NAMES, SPTPARUKO_NAMES, SPTAGENT3_NAMES,
  SPTAGENT8_NAMES, SPTAGENT4_NAMES, SPTKOJAKE_NAMES, HBRRUKA_NAMES,
  HBRYUKI_NAMES, HBRMEGUMI_NAMES, HBRTSUKASA_NAMES, HBRKAREN_NAMES,
  HBRTAMA_NAMES, HBRERIKA_NAMES, HBRICHIGO_NAMES, HBRSUMOMO_NAMES,
  MELTAN_NAMES, MELMETAL_NAMES, ARAICHU_NAMES, CARNIVINE_NAMES, YAKUMOREISO_NAMES,
  // バッチ71: ふりがな・フリガナ・中点なし表記でも正規名のカードとして召喚する。
  AAJUDGE_NAMES, AABARAN_NAMES, AARAYFA_NAMES, AANAYUTA_NAMES, AAASOGI_NAMES,
  AASUSATO_NAMES, AAHOLMES_NAMES, AAIRIS_NAMES, AAVANZIEKS_NAMES, AAGINA_NAMES,
  AADOBINBO_NAMES, AAGALACTICA_NAMES, TWENEKU_NAMES, TWESHIKI_NAMES, TWEBEAT_NAMES,
  TWEYOSHUA_NAMES, TWERHYME_NAMES, TWEHANEKOMA_NAMES, TWEMINAMIMOTO_NAMES, TWEKARIYA_NAMES,
]) {
  const canonical = list[0];
  if (!canonical) continue;
  for (const alias of list) ALIAS_CANONICAL[alias] = canonical;
}

// クラブ (Krabby) はポケモン クラブへ厳密登録する：
// 登録がないと canonicalNameFor のファジー解決が
// 「クラブ（北斗の拳）」の括弧を落として「クラブ」に一致させ、
// 裸名「クラブ」が北斗の拳側に解決してしまう回帰になる
// （HKバッチ#1検証で発覚。設計書どおり KRABBY_NAMES が先に解決する）。
for (const alias of KRABBY_NAMES) {
  ALIAS_CANONICAL[alias] = KRABBY_NAMES[0] ?? alias;
}

// バッチ159・160: ふりがな・フリガナ・中点なし表記でも正規名のカードとして
// 召喚する (バッチ159監査で「ほりきょうこ」が別名のまま保存され
// ランダム生成に見えた不具合の修正。裸名は他作品と衝突するため
// B159は裸名を除いて登録する)。河内亞也子は「かわうちあやこ」
// 読みでも正規名へ寄せる。
for (const list of B159_CARDS.map(([names]) => names)) {
  const canonical = list[0];
  if (!canonical) continue;
  for (const alias of list.filter((_, i) => i !== 4)) ALIAS_CANONICAL[alias] = canonical;
}
for (const list of B160_CARDS.map(([names]) => names)) {
  const canonical = list[0];
  if (!canonical) continue;
  for (const alias of list) ALIAS_CANONICAL[alias] = canonical;
}
// バッチ161: ふりがな・フリガナでも正規名のカードとして召喚する。
// 裸名(勇儀・小傘・一輪・水蜜・星・はたて・こころ・青娥・芳香・布都・
// 影狼・弁々・八橋・針妙丸・雷鼓)は他作品と衝突しないため登録し、
// 白蓮・神子は裸名を登録せず collisions.ts の作品選択候補に回す。
for (const list of B161_CARDS.map(([names]) => names)) {
  const canonical = list[0];
  if (!canonical) continue;
  for (const alias of list) ALIAS_CANONICAL[alias] = canonical;
}
// (以下、ビルド成果物から復元した区間)
for (const list of B164_CARDS.map(([names]) => names)) {
  const canonical = list[0];
  if (!canonical)
    continue;
  for (const alias of list) {
    if (canonical === "ゲン（亜人）" && (alias === "ゲン" || alias === "げん"))
      continue;
    ALIAS_CANONICAL[alias] = canonical;
  }
}
// バッチ165: ふりがな・フリガナでも正規名のカードとして召喚する。
// 裸名レム・れむ・L・える・エルは他作品と衝突するため登録せず
// collisions.ts の作品選択候補に回す。
for (const list of B165_CARDS.map(([names]) => names)) {
  const canonical = list[0];
  if (!canonical) continue;
  for (const alias of list) {
    if (canonical === "レム（DEATH NOTE）" && (alias === "レム" || alias === "れむ")) continue;
    if (canonical === "L（DEATH NOTE）" && (alias === "L" || alias === "える" || alias === "エル")) continue;
    ALIAS_CANONICAL[alias] = canonical;
  }
}
// バッチ166: ふりがな・フリガナでも正規名のカードとして召喚する。
// 裸名メロ・めろは既存の猫カードと衝突するため登録せず
// collisions.ts の作品選択候補に回す。
for (const list of B166_CARDS.map(([names]) => names)) {
  const canonical = list[0];
  if (!canonical) continue;
  for (const alias of list) {
    if (canonical === "メロ（DEATH NOTE）" && (alias === "メロ" || alias === "めろ")) continue;
    ALIAS_CANONICAL[alias] = canonical;
  }
}
// バッチ167: ふりがな・フリガナ・中点なし表記でも正規名のカードとして召喚する。
for (const list of B167_CARDS.map(([names]) => names)) {
  const canonical = list[0];
  if (!canonical) continue;
  for (const alias of list) ALIAS_CANONICAL[alias] = canonical;
}
// バッチ168: ふりがな・フリガナ・中点なし表記でも正規名のカードとして召喚する。
// 裸名が他作品と衝突するものは登録せず collisions.ts の作品選択候補に回す。
for (const list of B168_CARDS.map(([names]) => names)) {
  const canonical = list[0];
  if (!canonical) continue;
  for (const alias of list) {
    if (["ミキ", "みき", "ブリュンヒルデ", "ぶりゅんひるで", "ゲル", "げる", "トール", "とーる", "アダム", "あだむ", "ゼウス", "ぜうす", "佐々木小次郎", "ささきこじろう", "小次郎", "こじろう", "ポセイドン", "ぽせいどん", "ジャック・ザ・リッパー", "ジャックザリッパー", "じゃっくざりっぱー", "ヘラクレス", "へらくれす", "シヴァ", "しば", "釈迦", "しゃか"].includes(alias)) continue;
    ALIAS_CANONICAL[alias] = canonical;
  }
}
// バッチ169: ふりがな・フリガナ・中点なし表記でも正規名のカードとして召喚する。
// 裸名が他作品と衝突するものは登録せず collisions.ts の作品選択候補に回す。
for (const list of B169_CARDS.map(([names]) => names)) {
  const canonical = list[0];
  if (!canonical) continue;
  for (const alias of list) {
    if (["ハデス", "はです", "ベルゼブブ", "べるぜぶぶ", "アポロン", "あぽろん", "沖田総司", "おきたそうじ", "スサノオ", "すさのお", "ロキ", "ろき", "オーディン", "おーでぃん", "アヌビス", "あぬびす", "坂田金時", "さかたきんとき", "ノストラダムス", "のすとらだむす", "アサ", "あさ", "ハナ", "はな"].includes(alias)) continue;
    ALIAS_CANONICAL[alias] = canonical;
  }
}
// バッチ170: ふりがな・フリガナ表記でも正規名のカードとして召喚する。
// 裸名が他作品と衝突するものは登録せず collisions.ts の作品選択候補に回す。
for (const list of B170_CARDS.map(([names]) => names)) {
  const canonical = list[0];
  if (!canonical) continue;
  for (const alias of list) {
    if (["ジン", "じん", "ヒカル", "ひかる", "ガブリエル", "がぶりえる", "梅", "うめ", "有栖", "ありす", "松", "しょう", "リュウジ", "りゅうじ", "わに"].includes(alias)) continue;
    ALIAS_CANONICAL[alias] = canonical;
  }
}
for (const alias of ["河内亞也子", "河内亜也子", "こうちあやこ", "コウチアヤコ", "かわうちあやこ", "カワウチアヤコ", "Ayako Kouchi"]) {
  ALIAS_CANONICAL[alias] = "河内亞也子";
}
// nda-connie-v1 コニー・スプリンガー別名（裸名コニー/こにーは約ネバと衝突するため登録しない）
for (const alias of ["コニー・スプリンガー", "こにー・すぷりんがー", "コニースプリンガー", "こにーすぷりんがー", "Connie Springer", "Springer Connie", "コニー・スプリンガー（進撃の巨人）", "進撃の巨人のコニー・スプリンガー", "進撃の巨人のコニー"]) {
  ALIAS_CANONICAL[alias] = "コニー・スプリンガー";
}
// nda-hikari-v1 ヒカリ（ポケットモンスター）別名（裸名ヒカリ/ひかりはゼノブレイド2等と衝突するため登録しない）
for (const alias of ["ヒカリ（ポケットモンスター）", "ひかり（ぽけっとものすたー）", "ポケットモンスターのヒカリ", "ポケモンのヒカリ", "シンオウのヒカリ", "しんおうのひかり", "ヒカリ（シンオウ）", "Dawn", "Hikari (Pokemon)", "Hikari (Pokémon)"]) {
  ALIAS_CANONICAL[alias] = "ヒカリ（ポケットモンスター）";
}
// nda-marie-v1 マリィ別名
for (const alias of ["マリィ", "まりぃ", "Marnie", "ガラルのマリィ", "マリィ（ポケットモンスター）", "ポケットモンスターのマリィ", "ポケモンのマリィ", "スパイクタウンのマリィ"]) {
  ALIAS_CANONICAL[alias] = "マリィ";
}
// nda-motoko-v1 草薙素子別名（草薙・少佐の単独表記は他キャラと衝突しうるため入れない）
for (const alias of ["草薙素子", "くさなぎもとこ", "草薙素子（攻殻機動隊）", "攻殻機動隊の草薙素子", "Motoko Kusanagi", "Kusanagi Motoko"]) {
  ALIAS_CANONICAL[alias] = "草薙素子";
}
// nda-koruni-za-v1 コルニ（ポケモンZA）別名（裸名コルニ/こるには前コルニと衝突するため登録せず候補選択へ）
for (const alias of ["コルニ（ポケモンZA）", "ポケモンZAのコルニ", "こるに（ぽけもんZA）", "ぽけもんZAのこるに", "コルニ（ポケットモンスターZA）", "ポケットモンスターZAのコルニ", "コルニZA", "ZAのコルニ", "Korrina (Pokemon ZA)", "Korrina (Pokémon ZA)"]) {
  ALIAS_CANONICAL[alias] = "コルニ（ポケモンZA）";
}
// nda-linnay-v1 リンネー（鳴潮）別名
for (const alias of ["リンネー", "りんねー", "Linnay", "リンネー（鳴潮）", "鳴潮のリンネー", "リンネー（めいちょう）", "めいちょうのりんねー", "鳴潮リンネー"]) {
  ALIAS_CANONICAL[alias] = "リンネー";
}
// nda-anarchy-stocking-v1 アナーキー・ストッキング別名（英語Anarchy Stockingは未來指定で召喚ヒット）
for (const alias of ["アナーキー・ストッキング", "あなーきー・すとっきんぐ", "アナーキーストッキング", "あなーきーすとっきんぐ", "Anarchy Stocking", "anarchy stocking", "Stocking Anarchy", "ストッキング・アナーキー", "パンティ＆ストッキングのアナーキー・ストッキング", "アナーキー・ストッキング（パンティ＆ストッキング）"]) {
  ALIAS_CANONICAL[alias] = "アナーキー・ストッキング";
}
// nda-iris-bw2-v1 アイリス（ポケモンBW2）別名（裸名アイリス/あいりすは候補選択のため登録しない）
for (const alias of ["アイリス（ポケモンBW2）", "ポケモンBW2のアイリス", "あいりす（ぽけもんBW2）", "ぽけもんBW2のあいりす", "アイリス（ポケットモンスター ブラック2・ホワイト2）", "アイリス（ポケモンブラック2・ホワイト2）", "ポケットモンスターBW2のアイリス", "アイリスBW2", "BW2のアイリス", "イッシュチャンピオンのアイリス", "Iris (Pokemon BW2)", "Iris (Pokémon Black 2 and White 2)"]) {
  ALIAS_CANONICAL[alias] = "アイリス（ポケモンBW2）";
}
// nda-ye-shunguang-v1 葉瞬光（ゼンゼロ）別名
for (const alias of ["葉瞬光", "イェ・シュングァン", "いぇ・しゅんぐぁん", "イェシュングァン", "いぇしゅんぐぁん", "ようしゅんこう", "ヨウシュンコウ", "Ye Shunguang", "ye shunguang", "ゼンゼロの葉瞬光", "葉瞬光（ゼンゼロ）", "ゼンレスゾーンゼロの葉瞬光", "葉瞬光（ゼンレスゾーンゼロ）", "ぜんぜろのようしゅんこう"]) {
  ALIAS_CANONICAL[alias] = "葉瞬光";
}
// nda-steelix-v2 ハガネール別名
for (const alias of ["ハガネール", "はがねーる", "Steelix", "steelix", "ポケモンのハガネール", "ハガネール（ポケモン）", "ポケットモンスターのハガネール", "ハガネール（ポケットモンスター）", "ぽけもんのはがねーる"]) {
  ALIAS_CANONICAL[alias] = "ハガネール";
}
// nda-runerigus-v2 デスバーン別名
for (const alias of ["デスバーン", "ですばーん", "Runerigus", "runerigus", "ポケモンのデスバーン", "デスバーン（ポケモン）", "ポケットモンスターのデスバーン", "デスバーン（ポケットモンスター）", "ぽけもんのですばーん"]) {
  ALIAS_CANONICAL[alias] = "デスバーン";
}
// nda-remielle-dan-v1 レミエール・ダン（ゼンゼロ）別名
for (const alias of ["レミエール・ダン", "れみえーる・だん", "レミエールダン", "れみえーるだん", "レミエール", "れみえーる", "Remielle Dan", "remielle dan", "ゼンゼロのレミエール・ダン", "レミエール・ダン（ゼンゼロ）", "ゼンレスゾーンゼロのレミエール・ダン", "レミエール・ダン（ゼンレスゾーンゼロ）", "ぜんぜろのれみえーる・だん", "ゼンゼロのレミエール", "レミエール（ゼンゼロ）"]) {
  ALIAS_CANONICAL[alias] = "レミエール・ダン";
}
// nda-serperior-v2 ジャローダ（ポケモン）別名
for (const alias of ["ジャローダ", "じゃろーだ", "Serperior", "serperior", "ポケモンのジャローダ", "ジャローダ（ポケモン）", "ポケットモンスターのジャローダ", "ジャローダ（ポケットモンスター）", "ぽけもんのじゃろーだ"]) {
  ALIAS_CANONICAL[alias] = "ジャローダ";
}
// nda-cofagrigus-v2 デスカーン（ポケモン）別名
for (const alias of ["デスカーン", "ですかーん", "Cofagrigus", "cofagrigus", "ポケモンのデスカーン", "デスカーン（ポケモン）", "ポケットモンスターのデスカーン", "デスカーン（ポケットモンスター）", "ぽけもんのですかーん"]) {
  ALIAS_CANONICAL[alias] = "デスカーン";
}
// nda-exploud-v2 バクオング（ポケモン）別名
for (const alias of ["バクオング", "ばくおんぐ", "Exploud", "exploud", "ポケモンのバクオング", "バクオング（ポケモン）", "ポケットモンスターのバクオング", "バクオング（ポケットモンスター）", "ぽけもんのばくおんぐ"]) {
  ALIAS_CANONICAL[alias] = "バクオング";
}
// nda-meowscarada-v2 マスカーニャ（ポケモン）別名
for (const alias of ["マスカーニャ", "ますかーにゃ", "Meowscarada", "meowscarada", "ポケモンのマスカーニャ", "マスカーニャ（ポケモン）", "ポケットモンスターのマスカーニャ", "マスカーニャ（ポケットモンスター）", "ぽけもんのますかーにゃ"]) {
  ALIAS_CANONICAL[alias] = "マスカーニャ";
}
// nda-subete-ubaune-v1 スベテ・ウバウネ（妖怪ウォッチ）別名
for (const alias of ["スベテ・ウバウネ", "すべて・うばうね", "スベテウバウネ", "すべてうばうね", "妖怪ウォッチのスベテ・ウバウネ", "スベテ・ウバウネ（妖怪ウォッチ）", "妖怪ウォッチバスターズのスベテ・ウバウネ", "スベテ・ウバウネ（妖怪ウォッチバスターズ）", "ようかいウォッチのすべて・うばうね"]) {
  ALIAS_CANONICAL[alias] = "スベテ・ウバウネ";
}
// nda-nemurin-mission-v1 ネムリン別名
for (const alias of ["ネムリン", "ねむりん", "Nemurin", "nemurin"]) {
  ALIAS_CANONICAL[alias] = "ネムリン";
}
// nda-sorcerer-mission-v1 ソーサラー別名
for (const alias of ["ソーサラー", "そーさらー", "Sorcerer", "sorcerer"]) {
  ALIAS_CANONICAL[alias] = "ソーサラー";
}
// nda-rei-cards-v1 レイの3枚＋エレキビー／サラマンド別名
for (const [alias, canon] of [["もぐらねこ","もぐらねこ"],["モグラネコ","もぐらねこ"],["もぐら猫","もぐらねこ"],["つよつよドラゴン","つよつよドラゴン"],["ツヨツヨドラゴン","つよつよドラゴン"],["つよつよどらごん","つよつよドラゴン"],["さいきょーペンギン","さいきょーペンギン"],["サイキョーペンギン","さいきょーペンギン"],["さいきょうペンギン","さいきょーペンギン"],["最強ペンギン","さいきょーペンギン"],["エレキビー","エレキビー"],["えれきびー","エレキビー"],["サラマンド","サラマンド"],["さらまんど","サラマンド"],["タートルキング","タートルキング"],["たーとるきんぐ","タートルキング"],["お祭り男","お祭り男"],["おまつりおとこ","お祭り男"],["ウルトラバード","ウルトラバード"],["うるとらばーど","ウルトラバード"]]) { // nda-ep2-wave2-v1
  ALIAS_CANONICAL[alias] = canon;
}
export var ROWLET_NAMES = ["モクロー", "Rowlet"];
// nda-shisa-v2 シーサー（ちいかわ）別名
for (const alias of ["シーサー", "しーさー", "Shisa", "shisa", "ちいかわのシーサー", "シーサー（ちいかわ）", "ちいかわのしーさー"]) {
  ALIAS_CANONICAL[alias] = "シーサー";
}

// nda-koraidon-v2 コライドン（ポケモン）別名
for (const alias of ["コライドン", "こらいどん", "Koraidon", "koraidon", "ポケモンのコライドン", "コライドン（ポケモン）", "ポケットモンスターのコライドン", "コライドン（ポケットモンスター）", "ぽけもんのこらいどん"]) {
  ALIAS_CANONICAL[alias] = "コライドン";
}

// nda-miraidon-v2 ミライドン（ポケモン）別名
for (const alias of ["ミライドン", "みらいどん", "Miraidon", "miraidon", "ポケモンのミライドン", "ミライドン（ポケモン）", "ポケットモンスターのミライドン", "ミライドン（ポケットモンスター）", "ぽけもんのみらいどん"]) {
  ALIAS_CANONICAL[alias] = "ミライドン";
}

// nda-shagaru-v2 シャガルマガラ（モンスターハンター）別名
for (const alias of ["シャガルマガラ", "しゃがるまがら", "Shagaru Magala", "shagaru magala", "モンスターハンターのシャガルマガラ", "シャガルマガラ（モンスターハンター）", "モンハンのシャガルマガラ", "シャガルマガラ（モンハン）", "もんすたーはんたーのしゃがるまがら"]) {
  ALIAS_CANONICAL[alias] = "シャガルマガラ";
}

// nda-fluttermane-v2 ハバタクカミ（ポケモン）別名
for (const alias of ["ハバタクカミ", "はばたくかみ", "Flutter Mane", "fluttermane", "ポケモンのハバタクカミ", "ハバタクカミ（ポケモン）", "ポケットモンスターのハバタクカミ", "ハバタクカミ（ポケットモンスター）", "ぽけもんのはばたくかみ"]) {
  ALIAS_CANONICAL[alias] = "ハバタクカミ";
}

// nda-bellatrix-v1 ベラトリックス・レストレンジ（ハリー・ポッター）別名
for (const alias of ["ベラトリックス・レストレンジ", "べらとりっくす・れすとれんじ", "ベラトリックス", "べらとりっくす", "Bellatrix Lestrange", "bellatrix lestrange", "Bellatrix", "ハリー・ポッターのベラトリックス・レストレンジ", "ベラトリックス・レストレンジ（ハリー・ポッター）", "はりー・ぽったーのべらとりっくす・れすとれんじ"]) {
  ALIAS_CANONICAL[alias] = "ベラトリックス・レストレンジ";
}

// nda-drum-vivant-v2 ドラム（VIVANT）別名
for (const alias of ["ドラム", "どらむ", "Drum", "drum", "VIVANTのドラム", "ドラム（VIVANT）", "vivantのどらむ", "VIVANTのどらむ"]) {
  ALIAS_CANONICAL[alias] = "ドラム";
}

// nda-jane-doe-v2 ジェーン・ドゥ（ゼンゼロ）別名
for (const alias of ["ジェーン・ドゥ", "じぇーん・どぅ", "ジェーンドゥ", "じぇーんどぅ", "Jane Doe", "jane doe", "ゼンゼロのジェーン・ドゥ", "ジェーン・ドゥ（ゼンゼロ）", "ぜんぜろのじぇーん・どぅ"]) {
  ALIAS_CANONICAL[alias] = "ジェーン・ドゥ";
}

// nda-lindverne-v1 リンドヴェルヌ・サンブリンガー（ゼンゼロ）別名（「リンドヴェルヌ」だけでもヒット）
for (const alias of ["リンドヴェルヌ・サンブリンガー", "りんどゔぇるぬ・さんぶりんがー", "リンドヴェルヌサンブリンガー", "りんどゔぇるぬさんぶりんがー", "リンドヴェルヌ", "りんどゔぇるぬ", "ゼンゼロのリンドヴェルヌ・サンブリンガー", "リンドヴェルヌ・サンブリンガー（ゼンゼロ）", "ゼンゼロのリンドヴェルヌ", "リンドヴェルヌ（ゼンゼロ）", "ぜんぜろのりんどゔぇるぬ・さんぶりんがー", "ぜんぜろのりんどゔぇるぬ"]) {
  ALIAS_CANONICAL[alias] = "リンドヴェルヌ・サンブリンガー";
}

// nda-motsuaki-gaki-v1 もつあきのガキ別名（「もつガキ」でもヒット）
for (const alias of ["もつあきのガキ", "もつあきのがき", "もつガキ", "もつがき"]) {
  ALIAS_CANONICAL[alias] = "もつあきのガキ";
}

// nda-yveltal-v2 イベルタル別名（既存上書き、ひらがなでもヒット）
for (const alias of ["イベルタル", "いべるたる", "ポケモンのイベルタル", "イベルタル（ポケモン）", "ぽけもんのいべるたる"]) {
  ALIAS_CANONICAL[alias] = "イベルタル";
}

// nda-ironvaliant-v2 テツノブジン別名（既存上書き、ひらがなでもヒット）
for (const alias of ["テツノブジン", "てつのぶじん", "Iron Valiant", "iron valiant", "ironvaliant", "ポケモンのテツノブジン", "テツノブジン（ポケモン）", "ポケットモンスターのテツノブジン", "テツノブジン（ポケットモンスター）", "ぽけもんのてつのぶじん"]) {
  ALIAS_CANONICAL[alias] = "テツノブジン";
}

// nda-owari-v1 尾張（アズールレーン）別名（ひらがなでもヒット）
for (const alias of ["尾張", "おわり", "アズールレーンの尾張", "尾張（アズールレーン）", "あずーるれーんのおわり", "アズレンの尾張", "あずれんのおわり", "Owari", "owari"]) {
  ALIAS_CANONICAL[alias] = "尾張";
}

// nda-umbreon-v2 ブラッキー（ポケモン）別名（ひらがなでもヒット）
for (const alias of ["ブラッキー", "ぶらっきー", "Umbreon", "umbreon", "ポケモンのブラッキー", "ブラッキー（ポケモン）", "ポケットモンスターのブラッキー", "ブラッキー（ポケットモンスター）", "ぽけもんのぶらっきー"]) {
  ALIAS_CANONICAL[alias] = "ブラッキー";
}

// nda-yvonne-v1 イヴォンヌ（アークナイツ:エンドフィールド）別名（ひらがなでもヒット）
for (const alias of ["イヴォンヌ", "いゔぉんぬ", "いヴォンヌ", "いぶぉんぬ", "いゔおんぬ", "Yvonne", "yvonne", "アークナイツ:エンドフィールドのイヴォンヌ", "イヴォンヌ（アークナイツ:エンドフィールド）", "エンドフィールドのイヴォンヌ", "イヴォンヌ（エンドフィールド）", "あーくないつえんどふぃーるどのいゔぉんぬ", "えんどふぃーるどのいゔぉんぬ"]) {
  ALIAS_CANONICAL[alias] = "イヴォンヌ";
}

// nda-seika-za-v1 セイカ（ポケモンZA）別名（ひらがなでもヒット）
for (const alias of ["セイカ", "せいか", "ポケモンZAのセイカ", "セイカ（ポケモンZA）", "ぽけもんzaのせいか", "ポケットモンスターのセイカ", "セイカ（ポケットモンスター）", "MZ団のセイカ", "Seika", "seika"]) {
  ALIAS_CANONICAL[alias] = "セイカ";
}

// nda-scorpiad-v1 紅殻魔スコルパイド別名（ひらがなでもヒット）
for (const alias of ["紅殻魔スコルパイド", "べにがらますこるぱいど", "スコルパイド", "すこるぱいど", "紅殻魔", "ドラクエの紅殻魔スコルパイド", "紅殻魔スコルパイド（ドラクエ）", "どらくえのべにがらますこるぱいど", "ドラゴンクエストの紅殻魔スコルパイド", "紅殻魔スコルパイド（ドラゴンクエスト）"]) {
  ALIAS_CANONICAL[alias] = "紅殻魔スコルパイド";
}

// nda-videl-v1 ビーデル（ドラゴンボール）別名（ひらがなでもヒット）
for (const alias of ["ビーデル", "びーでる", "Videl", "videl", "ドラゴンボールのビーデル", "ビーデル（ドラゴンボール）", "どらごんぼーるのびーでる", "グレートサイヤマン2号", "ぐれーとさいやまん2ごう"]) {
  ALIAS_CANONICAL[alias] = "ビーデル";
}
