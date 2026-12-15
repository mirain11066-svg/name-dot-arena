// @ts-nocheck
// バッチ170: 黄泉のツガイ残り8枚(影森ジン〜ガブリエル（黄泉のツガイ）、ジン=影森ジン・田寺リュウ=デラは同一人物、影森アキオ=黒谷アキオ・田寺ハルオ=黒谷ハルオとして登録、影森ユウ・田寺マヨイは実在せず無視)+生徒会にも穴はある！12枚(水之江梅〜月岡つかさ)。新ギミック「生徒会の絆」(生徒会同士+7%/体)、「ツガイの絆」拡張。pending絵ニコラ・テスラ生成登録、ロキ（終末のワルキューレ）は生成拒否で絵未生成pending継続。バッチ165〜169の遠距離/全体/CT/回復登録漏れも修正。
// カードデータ（作品別ファイル。旧 generate.ts L25468-L25685）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import type { GeneratedCard } from "../card-core";
import { HBRERIKA_NAMES, HBRICHIGO_NAMES, HBRKAREN_NAMES, HBRMEGUMI_NAMES, HBRRUKA_NAMES,
  HBRSUMOMO_NAMES, HBRTAMA_NAMES, HBRTSUKASA_NAMES, HBRYUKI_NAMES, SPTAGENT3_NAMES,
  SPTAGENT4_NAMES, SPTAGENT8_NAMES, SPTATARIME_NAMES, SPTBUKICHI_NAMES, SPTDJTAKOWASA_NAMES,
  SPTDOWNY_NAMES, SPTKOJAKE_NAMES, SPTKUMA_NAMES, SPTPARUKO_NAMES, SPTTAKOWASA_NAMES, hbrerikaCard,
  hbrichigoCard, hbrkarenCard, hbrmegumiCard, hbrrukaCard, hbrsumomoCard, hbrtamaCard,
  hbrtsukasaCard, hbryukiCard, sptagent3Card, sptagent4Card, sptagent8Card, sptatarimeCard,
  sptbukichiCard, sptdjtakowasaCard, sptdownyCard, sptkojakeCard, sptkumaCard, sptparukoCard,
  spttakowasaCard } from "./batch-059";
import { KKGODAI_NAMES, KKGOUDA_NAMES, KKGOUKETSU_NAMES, KKHASEBE_NAMES, KKHIROSHI_NAMES,
  KKKAMIJO_NAMES, KKKINOSHITA_NAMES, KKKUMADA_NAMES, KKKUNIO_NAMES, KKMAMI_NAMES, KKMISUZU_NAMES,
  KKMORIMOTO_NAMES, KKNISHIMURA_NAMES, KKONIZUKA_NAMES, KKRIKI_NAMES, KKRYUICHI_NAMES,
  KKRYUJI_NAMES, KKSABU_NAMES, KKSAOTOME_NAMES, KKSHINJI_NAMES, KKTAIRA_NAMES, KKTODO_NAMES,
  KKYAMADA_NAMES, KKYAMAMOTO_NAMES, MS2D_NAMES, MSCORE_NAMES, MSMILA_NAMES, MSSLEEPY_NAMES,
  MSUGLY_NAMES, RAYALCYONE_NAMES, RAYASKOT_NAMES, RAYCLEF_NAMES, RAYEMERAUDE_NAMES, RAYFERIO_NAMES,
  RAYFUU_NAMES, RAYHIKARU_NAMES, RAYMOKONA_NAMES, RAYPRESEA_NAMES, RAYUMI_NAMES, RAYZAGATO_NAMES,
  kkgodaiCard, kkgoudaCard, kkgouketsuCard, kkhasebeCard, kkhiroshiCard, kkkamijoCard,
  kkkinoshitaCard, kkkumadaCard, kkkunioCard, kkmamiCard, kkmisuzuCard, kkmorimotoCard,
  kknishimuraCard, kkonizukaCard, kkrikiCard, kkryuichiCard, kkryujiCard, kksabuCard,
  kksaotomeCard, kkshinjiCard, kktairaCard, kktodoCard, kkyamadaCard, kkyamamotoCard, ms2dCard,
  mscoreCard, msmilaCard, mssleepyCard, msuglyCard, rayalcyoneCard, rayaskotCard, rayclefCard,
  rayemeraudeCard, rayferioCard, rayfuuCard, rayhikaruCard, raymokonaCard, raypreseaCard,
  rayumiCard, rayzagatoCard } from "./batch-073";
import { AHAYAME_NAMES, AHCHIHARU_NAMES, AHCHIKAGE_NAMES, AHCHINATSU_NAMES, AHDAIKI_NAMES,
  AHHARYU_NAMES, AHHINAOBA_NAMES, AHHINA_NAMES, AHHYODO_NAMES, AHKISHI_NAMES, AHKYO_NAMES,
  AHSAKI_NAMES, AHTAIKI_NAMES, AHYUSA_NAMES, RAYCALDINA_NAMES, RAYEAGLE_NAMES, RAYGEO_NAMES,
  RAYLANTIS_NAMES, RAYTATRA_NAMES, RAYZETA_NAMES, ahayameCard, ahchiharuCard, ahchikageCard,
  ahchinatsuCard, ahdaikiCard, ahharyuCard, ahhinaCard, ahhinaobaCard, ahhyodoCard, ahkishiCard,
  ahkyoCard, ahsakiCard, ahtaikiCard, ahyusaCard, raycaldinaCard, rayeagleCard, raygeoCard,
  raylantisCard, raytatraCard, rayzetaCard } from "./batch-075";
import { BLBACHIRA_NAMES, BLCHIGIRI_NAMES, BLGAGAMARU_NAMES, BLISAGI_NAMES, BLKUNIGAMI_NAMES,
  BLRAICHI_NAMES, BSAOI_NAMES, BSARAYA_NAMES, BSEGAWA_NAMES, BSFUKAZAWA_NAMES, BSIWASA_NAMES,
  BSMARUO_NAMES, BSMIYAGAWA_NAMES, BSMONMA_NAMES, BSNABAE_NAMES, BSOKADA_NAMES, BSSHIMIZU_NAMES,
  BSTAJIMA_NAMES, BSTAKAZAKI_NAMES, HJAOKI_NAMES, HJDATE_NAMES, HJFUJII_NAMES, HJHIROKO_NAMES,
  HJIPPO_NAMES, HJITAGAKI_NAMES, HJKAMOGAWA_NAMES, HJKIMURA_NAMES, HJKUMI_NAMES, HJMASHIBA_NAMES,
  HJMIYATA_NAMES, HJRICARDO_NAMES, HJSAWAMURA_NAMES, HJSENDO_NAMES, HJTAKAMURA_NAMES, HJVOLG_NAMES,
  HJYAGI_NAMES, HJYAMADA_NAMES, HQAZUMANE_NAMES, HQENNOSHITA_NAMES, HQGOSHIKI_NAMES,
  HQHINATA_NAMES, HQIWAIZUMI_NAMES, HQKAGEYAMA_NAMES, HQKINDAICHI_NAMES, HQKINOSHITA_NAMES,
  HQKUNIMI_NAMES, HQNARITA_NAMES, HQNISHINOYA_NAMES, HQOHIRA_NAMES, HQOIKAWA_NAMES,
  HQSAWAMURA_NAMES, HQSHIMIZU_NAMES, HQSHIRABU_NAMES, HQSUGAWARA_NAMES, HQTAKEDA_NAMES,
  HQTANAKA_NAMES, HQTENDO_NAMES, HQTSUKISHIMA_NAMES, HQUKAI_NAMES, HQUSHIJIMA_NAMES, HQYACHI_NAMES,
  HQYAMAGATA_NAMES, HQYAMAGUCHI_NAMES, KBAKASHI_NAMES, KBAOMINE_NAMES, KBFUKUDA_NAMES,
  KBFUKUI_NAMES, KBFURIHATA_NAMES, KBHANAMIYA_NAMES, KBHAYAKAWA_NAMES, KBHAYAMA_NAMES,
  KBHIMURO_NAMES, KBHYUGA_NAMES, KBIMAYOSHI_NAMES, KBIZUKI_NAMES, KBKAGAMI_NAMES,
  KBKASAMATSU_NAMES, KBKAWAHARA_NAMES, KBKISE_NAMES, KBKIYOSHI_NAMES, KBKOGANEI_NAMES,
  KBKUROKO_NAMES, KBMAYUZUMI_NAMES, KBMIBUCHI_NAMES, KBMIDORIMA_NAMES, KBMITOBE_NAMES,
  KBMOMOI_NAMES, KBMORIYAMA_NAMES, KBMURASAKIBARA_NAMES, KBNEBUYA_NAMES, KBNIJIMURA_NAMES,
  KBOKAMURA_NAMES, KBRIKO_NAMES, KBRYUWEI_NAMES, KBSAKURAI_NAMES, KBSUSA_NAMES, KBTAKAO_NAMES,
  KBTSUCHIDA_NAMES, KBWAKAMATSU_NAMES, KDKAORU_NAMES, KDLIZ_NAMES, KDMARIN_NAMES, KDNOWA_NAMES,
  KDSAJUNA_NAMES, KDSHINJU_NAMES, KDSHIZUKU_NAMES, KDSOICHIRO_NAMES, KDSUZUKA_NAMES,
  KDWAKANA_NAMES, MDEMA_NAMES, MDHIKARU_NAMES, MDINORI_NAMES, MDIRUKA_NAMES, MDJUN_NAMES,
  MDMIKA_NAMES, MDMINAMI_NAMES, MDMINORU_NAMES, MDNACHIMARIO_NAMES, MDRINNA_NAMES, MDRIO_NAMES,
  MDRYOKA_NAMES, MDSAKURA_NAMES, MDSUZU_NAMES, MDTAKAMINE_NAMES, MDTSUKASA_NAMES, MDUOBUCHI_NAMES,
  MDYUUNA_NAMES, MGCALAMITYMARY_NAMES, MGCRANBERRY_NAMES, MGFAV_NAMES, MGHARDGOREALICE_NAMES,
  MGLAPUCELLE_NAMES, MGMAGICALOID44_NAMES, MGMINAEL_NAMES, MGNEMURIN_NAMES, MGPETCHKA_NAMES,
  MGPFLE_NAMES, MGRIPPLE_NAMES, MGRULER_NAMES, MGSHADOWGALE_NAMES, MGSISTERNANA_NAMES,
  MGSNOWWHITE_NAMES, MGSWIMSWIM_NAMES, MGTAMA_NAMES, MGTOPSPEED_NAMES, MGWEISS_NAMES,
  MGYUNAEL_NAMES, MSITEANDO_NAMES, MSITEASAHI_NAMES, MSITEAYA_NAMES, MSITEKANAME_NAMES,
  MSITEKIYOHARU_NAMES, MSITEKOSAME_NAMES, MSITEMANAGER_NAMES, MSITEMIHARU_NAMES, MSITENANA_NAMES,
  MSITENIJIMI_NAMES, MSITEORIBE_NAMES, MSITESARINA_NAMES, MSITESHIZUKA_NAMES, MSITETSUYUNO_NAMES,
  NWAYAKO_NAMES, NWFUBUKI_NAMES, NWGENBA_NAMES, NWICHIKAWA_NAMES, NWKOJIRO_NAMES,
  NWNORIMITSU_NAMES, NWSADAMUNE_NAMES, NWSHIZUKU_NAMES, NWTADATSUNE_NAMES, NWTADAYOSHI_NAMES,
  NWTAKATOKI_NAMES, NWTAKAUJI_NAMES, NWTOKITSUGU_NAMES, NWTOKIYUKI_NAMES, NWYORISHIGE_NAMES,
  NWYUKIYASU_NAMES, SDAKAGI_NAMES, SDANZAI_NAMES, SDAYAKO_NAMES, SDFUJIMA_NAMES, SDHANAGATA_NAMES,
  SDHARUKO_NAMES, SDJIN_NAMES, SDKAWATA_NAMES, SDKIYOTA_NAMES, SDKOGURE_NAMES, SDMAKI_NAMES,
  SDMITSUI_NAMES, SDMIYAGI_NAMES, SDRUKAWA_NAMES, SDSAKURAGI_NAMES, SDSAWAKITA_NAMES,
  SDSENDOH_NAMES, SDUOZUMI_NAMES, SFBILLY_NAMES, SFDEMETRIUS_NAMES, SFEMILE_NAMES, SFEWEN_NAMES,
  SFGEORGE_NAMES, SFJEEVES_NAMES, SFKEITH_NAMES, SFMARTHA_NAMES, SFMATTHEW_NAMES, SFSHARON_NAMES,
  SGFARIS_NAMES, SGITARU_NAMES, SGKAGARI_NAMES, SGKURISU_NAMES, SGLESKINEN_NAMES, SGMAHO_NAMES,
  SGMAYURI_NAMES, SGMOEKA_NAMES, SGNAE_NAMES, SGNAKABACHI_NAMES, SGOKABE_NAMES, SGRUKA_NAMES,
  SGSUZUHA_NAMES, SGTITOR_NAMES, SGYUKI_NAMES, SGYUUGO_NAMES, TPAKUTAGAWA_NAMES, TPATOBE_NAMES,
  TPFUJI_NAMES, TPHIYOSHI_NAMES, TPINUI_NAMES, TPJACKAL_NAMES, TPKABAJI_NAMES, TPKAIDO_NAMES,
  TPKAWAMURA_NAMES, TPKIKUMARU_NAMES, TPKIRIHARA_NAMES, TPMARUI_NAMES, TPMOMOSHIRO_NAMES,
  TPMUKAHI_NAMES, TPNIOU_NAMES, TPOISHI_NAMES, TPOSHITARI_NAMES, TPRYOMA_NAMES, TPSANADA_NAMES,
  TPSHIRAISHI_NAMES, TPSHISHIDO_NAMES, TPTEZUKA_NAMES, TPYAGYU_NAMES, TPYANAGI_NAMES,
  TPYUKIMURA_NAMES, YCAKIRA_NAMES, YCANKO_NAMES, YCHARU_NAMES, YCHATSUKA_NAMES, YCKABURA_NAMES,
  YCKIYOSUMI_NAMES, YCKOU_NAMES, YCKYOKO_NAMES, YCMAHIRU_NAMES, YCMIDORI_NAMES, YCNAZUNA_NAMES,
  YCNIKO_NAMES, YCSERI_NAMES, YCSUSUKI_NAMES, blbachiraCard, blchigiriCard, blgagamaruCard,
  blisagiCard, blkunigamiCard, blraichiCard, bsaoiCard, bsarayaCard, bsegawaCard, bsfukazawaCard,
  bsiwasaCard, bsmaruoCard, bsmiyagawaCard, bsmonmaCard, bsnabaeCard, bsokadaCard, bsshimizuCard,
  bstajimaCard, bstakazakiCard, hjaokiCard, hjdateCard, hjfujiiCard, hjhirokoCard, hjippoCard,
  hjitagakiCard, hjkamogawaCard, hjkimuraCard, hjkumiCard, hjmashibaCard, hjmiyataCard,
  hjricardoCard, hjsawamuraCard, hjsendoCard, hjtakamuraCard, hjvolgCard, hjyagiCard, hjyamadaCard,
  hqazumaneCard, hqennoshitaCard, hqgoshikiCard, hqhinataCard, hqiwaizumiCard, hqkageyamaCard,
  hqkindaichiCard, hqkinoshitaCard, hqkunimiCard, hqnaritaCard, hqnishinoyaCard, hqohiraCard,
  hqoikawaCard, hqsawamuraCard, hqshimizuCard, hqshirabuCard, hqsugawaraCard, hqtakedaCard,
  hqtanakaCard, hqtendoCard, hqtsukishimaCard, hqukaiCard, hqushijimaCard, hqyachiCard,
  hqyamagataCard, hqyamaguchiCard, kbakashiCard, kbaomineCard, kbfukudaCard, kbfukuiCard,
  kbfurihataCard, kbhanamiyaCard, kbhayakawaCard, kbhayamaCard, kbhimuroCard, kbhyugaCard,
  kbimayoshiCard, kbizukiCard, kbkagamiCard, kbkasamatsuCard, kbkawaharaCard, kbkiseCard,
  kbkiyoshiCard, kbkoganeiCard, kbkurokoCard, kbmayuzumiCard, kbmibuchiCard, kbmidorimaCard,
  kbmitobeCard, kbmomoiCard, kbmoriyamaCard, kbmurasakibaraCard, kbnebuyaCard, kbnijimuraCard,
  kbokamuraCard, kbrikoCard, kbryuweiCard, kbsakuraiCard, kbsusaCard, kbtakaoCard, kbtsuchidaCard,
  kbwakamatsuCard, kdkaoruCard, kdlizCard, kdmarinCard, kdnowaCard, kdsajunaCard, kdshinjuCard,
  kdshizukuCard, kdsoichiroCard, kdsuzukaCard, kdwakanaCard, mdemaCard, mdhikaruCard, mdinoriCard,
  mdirukaCard, mdjunCard, mdmikaCard, mdminamiCard, mdminoruCard, mdnachimarioCard, mdrinnaCard,
  mdrioCard, mdryokaCard, mdsakuraCard, mdsuzuCard, mdtakamineCard, mdtsukasaCard, mduobuchiCard,
  mdyuunaCard, mgcalamitymaryCard, mgcranberryCard, mgfavCard, mghardgorealiceCard,
  mglapucelleCard, mgmagicaloid44Card, mgminaelCard, mgnemurinCard, mgpetchkaCard, mgpfleCard,
  mgrippleCard, mgrulerCard, mgshadowgaleCard, mgsisternanaCard, mgsnowwhiteCard, mgswimswimCard,
  mgtamaCard, mgtopspeedCard, mgweissCard, mgyunaelCard, msiteandoCard, msiteasahiCard,
  msiteayaCard, msitekanameCard, msitekiyoharuCard, msitekosameCard, msitemanagerCard,
  msitemiharuCard, msitenanaCard, msitenijimiCard, msiteoribeCard, msitesarinaCard,
  msiteshizukaCard, msitetsuyunoCard, nwayakoCard, nwfubukiCard, nwgenbaCard, nwichikawaCard,
  nwkojiroCard, nwnorimitsuCard, nwsadamuneCard, nwshizukuCard, nwtadatsuneCard, nwtadayoshiCard,
  nwtakatokiCard, nwtakaujiCard, nwtokitsuguCard, nwtokiyukiCard, nwyorishigeCard, nwyukiyasuCard,
  sdakagiCard, sdanzaiCard, sdayakoCard, sdfujimaCard, sdhanagataCard, sdharukoCard, sdjinCard,
  sdkawataCard, sdkiyotaCard, sdkogureCard, sdmakiCard, sdmitsuiCard, sdmiyagiCard, sdrukawaCard,
  sdsakuragiCard, sdsawakitaCard, sdsendohCard, sduozumiCard, sfbillyCard, sfdemetriusCard,
  sfemileCard, sfewenCard, sfgeorgeCard, sfjeevesCard, sfkeithCard, sfmarthaCard, sfmatthewCard,
  sfsharonCard, sgfarisCard, sgitaruCard, sgkagariCard, sgkurisuCard, sgleskinenCard, sgmahoCard,
  sgmayuriCard, sgmoekaCard, sgnaeCard, sgnakabachiCard, sgokabeCard, sgrukaCard, sgsuzuhaCard,
  sgtitorCard, sgyukiCard, sgyuugoCard, tpakutagawaCard, tpatobeCard, tpfujiCard, tphiyoshiCard,
  tpinuiCard, tpjackalCard, tpkabajiCard, tpkaidoCard, tpkawamuraCard, tpkikumaruCard,
  tpkiriharaCard, tpmaruiCard, tpmomoshiroCard, tpmukahiCard, tpniouCard, tpoishiCard,
  tposhitariCard, tpryomaCard, tpsanadaCard, tpshiraishiCard, tpshishidoCard, tptezukaCard,
  tpyagyuCard, tpyanagiCard, tpyukimuraCard, ycakiraCard, ycankoCard, ycharuCard, ychatsukaCard,
  yckaburaCard, yckiyosumiCard, yckouCard, yckyokoCard, ycmahiruCard, ycmidoriCard, ycnazunaCard,
  ycnikoCard, ycseriCard, ycsusukiCard } from "./batch-076";
import { B133_0_NAMES, B133_10_NAMES, B133_11_NAMES, B133_12_NAMES, B133_13_NAMES, B133_14_NAMES,
  B133_15_NAMES, B133_16_NAMES, B133_17_NAMES, B133_18_NAMES, B133_19_NAMES, B133_1_NAMES,
  B133_2_NAMES, B133_3_NAMES, B133_4_NAMES, B133_5_NAMES, B133_6_NAMES, B133_7_NAMES, B133_8_NAMES,
  B133_9_NAMES, b133_0Card, b133_10Card, b133_11Card, b133_12Card, b133_13Card, b133_14Card,
  b133_15Card, b133_16Card, b133_17Card, b133_18Card, b133_19Card, b133_1Card, b133_2Card,
  b133_3Card, b133_4Card, b133_5Card, b133_6Card, b133_7Card, b133_8Card, b133_9Card } from "./batch-076-4";
import { B151_0_NAMES, B151_10_NAMES, B151_11_NAMES, B151_12_NAMES, B151_13_NAMES, B151_14_NAMES,
  B151_15_NAMES, B151_16_NAMES, B151_17_NAMES, B151_18_NAMES, B151_19_NAMES, B151_1_NAMES,
  B151_2_NAMES, B151_3_NAMES, B151_4_NAMES, B151_5_NAMES, B151_6_NAMES, B151_7_NAMES, B151_8_NAMES,
  B151_9_NAMES, b151_0Card, b151_10Card, b151_11Card, b151_12Card, b151_13Card, b151_14Card,
  b151_15Card, b151_16Card, b151_17Card, b151_18Card, b151_19Card, b151_1Card, b151_2Card,
  b151_3Card, b151_4Card, b151_5Card, b151_6Card, b151_7Card, b151_8Card, b151_9Card } from "./batch-151";

// バッチ170: 黄泉のツガイ残り8枚(影森ジン〜ガブリエル（黄泉のツガイ）、ジン=影森ジン・田寺リュウ=デラは同一人物、影森アキオ=黒谷アキオ・田寺ハルオ=黒谷ハルオとして登録、影森ユウ・田寺マヨイは実在せず無視)+生徒会にも穴はある！12枚(水之江梅〜月岡つかさ)。新ギミック「生徒会の絆」(生徒会同士+7%/体)、「ツガイの絆」拡張。pending絵ニコラ・テスラ生成登録、ロキ（終末のワルキューレ）は生成拒否で絵未生成pending継続。バッチ165〜169の遠距離/全体/CT/回復登録漏れも修正。
export const B170_0_NAMES = ["影森ジン", "かげもりじん", "カゲモリジン", "ジン", "じん", "JinKagemori"];
export function b170_0Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "影森家三男", classId: "mage", elementId: "dark", subElementId: "faker", hp: 258, atk: 45, spd: 44, form: "humanoid", species: "ytjin", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a2a3a", secondary: "#14141c", accent: "#7cc7ff", s1: ["掃除屋の顎", 284, "dark"], d1: "アンコウのツガイ「掃除屋」で敵1体を近距離から噛む。20%の確率で相手を恐怖状態にする。", s2: ["愛と誠の出し入れ", 156, "faker"], d2: "愛ちゃんが飲み込み誠くんが吐き出す連携で敵全体を遠距離から打つ。40%の確率で相手の能力アップを自分のものにする。", ab: ["冷静沈着な実務家", "相手の攻撃力・威力アップ効果を無効化する。ツガイの絆：自分以外の黄泉のツガイの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B170_1_NAMES = ["影森ゴンゾウ", "かげもりごんぞう", "カゲモリゴンゾウ", "ゴンゾウ", "ごんぞう", "GonzoKagemori"];
export function b170_1Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "影森家当主", classId: "knight", elementId: "dark", subElementId: "horror", hp: 270, atk: 46, spd: 36, form: "humanoid", species: "ytgonzo", skin: "#ffe3d0", hair: "#e8e8e8", primary: "#3a2a4a", secondary: "#1f1428", accent: "#f4c92f", s1: ["百鬼夜行の号令", 288, "dark"], d1: "百鬼夜行を率いて敵1体を近距離から打つ。クールタイム1。", s2: ["御館様の微笑み", 150, "horror"], d2: "朗らかな微笑みの裏の圧で敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["百鬼夜行の主", "全体攻撃を一身に受け、被ダメが20%減り、状態異常にならない。ツガイの絆：自分以外の黄泉のツガイの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B170_2_NAMES = ["影森ヒカル", "かげもりひかる", "カゲモリヒカル", "波久礼ヒカル", "はぐれひかる", "ヒカル", "ひかる", "HikaruKagemori"];
export function b170_2Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "影森家長男の漫画家", classId: "mage", elementId: "light", subElementId: "dark", hp: 256, atk: 44, spd: 40, form: "humanoid", species: "ythikaru", skin: "#ffe3d0", hair: "#4a3220", primary: "#2a2a3a", secondary: "#f2f2f2", accent: "#f28cb8", s1: ["黒白の上書き", 280, "light"], d1: "黒白（こくびゃく）の消去と描き替えで敵1体を遠距離から打つ。状態異常の相手への威力が1.5倍になる。", s2: ["プリきゅん原稿回復", 150, "lovely"], d2: "ハートフルな原稿の力で味方全体のHPを150回復する。", ab: ["波久礼ヒカル", "味方のHPを回復すると、自分もその半分回復する。ツガイの絆：自分以外の黄泉のツガイの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B170_3_NAMES = ["黒谷アキオ", "くろやあきお", "クロヤアキオ", "影森アキオ", "かげもりあきお", "アキオ", "あきお", "AkioKuroya"];
export function b170_3Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "痛覚なき大男", classId: "fighter", elementId: "earth", subElementId: "battle", hp: 272, atk: 48, spd: 38, form: "humanoid", species: "ytakio", skin: "#ffe3d0", hair: "#f2c8a0", primary: "#2a2a2a", secondary: "#4a3a2a", accent: "#a8e063", s1: ["ヤマノカミの圧殺", 292, "earth"], d1: "巨人のツガイ「ヤマノカミ」で敵1体を近距離から押し潰す。クールタイム1。", s2: ["山風と谷風", 160, "battle"], d2: "山風と谷風の二体で敵全体を近距離から打つ。", ab: ["痛覚なし", "威力250以上の攻撃を受けたとき、ダメージ後にHPを100回復する。ツガイの絆：自分以外の黄泉のツガイの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B170_4_NAMES = ["田寺ロウエイ", "たでらろうえい", "タデラロウエイ", "ロウエイ", "ろうえい", "RoweiTadera"];
export function b170_4Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "先代の田寺", classId: "ranger", elementId: "earth", subElementId: "dark", hp: 262, atk: 46, spd: 41, form: "humanoid", species: "ytrowei", skin: "#ffe3d0", hair: "#8a8a8a", primary: "#4a3a2a", secondary: "#2a2018", accent: "#f2c94c", s1: ["マヨイガの閉じ込め", 286, "earth"], d1: "迷い家に閉じ込めて敵1体を遠距離から打つ。20%の確率で相手を封印状態にする。", s2: ["東村の抜け道", 154, "dark"], d2: "抜け道を知る者の奇襲で敵全体を遠距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["東村の関係者", "戦闘開始時、相手は2ターンの間アイテムを使えない。ツガイの絆：自分以外の黄泉のツガイの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B170_5_NAMES = ["黒谷ハルオ", "くろやはるお", "クロヤハルオ", "田寺ハルオ", "たでらはるお", "ハルオ", "はるお", "HaruoKuroya"];
export function b170_5Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ツンツン頭の若者", classId: "fighter", elementId: "wind", subElementId: "battle", hp: 252, atk: 45, spd: 47, form: "humanoid", species: "ytharuo", skin: "#ffe3d0", hair: "#f2d38a", primary: "#2a3a6b", secondary: "#1a1a22", accent: "#f2c94c", s1: ["兎と亀の加速", 282, "wind"], d1: "兎と亀のツガイの速度で敵1体を近距離から打つ。この攻撃で敵カードを倒すと、こうげきが2段階、すばやさが1段階アップする。", s2: ["重さ付与の踏みつけ", 156, "battle"], d2: "重さを付与して敵全体を近距離から踏みつける。20%の確率で相手をすくみ状態にする。", ab: ["現代の若者", "攻撃を回避されると、こうげきが3段階アップする。ツガイの絆：自分以外の黄泉のツガイの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B170_6_NAMES = ["御陵", "みささぎ", "ミササギ", "MisasagiYomi"];
export function b170_6Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "西ノ村の使者", classId: "mage", elementId: "dark", subElementId: "holy", hp: 264, atk: 47, spd: 43, form: "humanoid", species: "ytmisasagi", skin: "#ffe3d0", hair: "#1a1a22", primary: "#14141c", secondary: "#3a2a5a", accent: "#f4c92f", s1: ["天と地の爆撃", 290, "dark"], d1: "天は上空から、地は地下から敵1体を遠距離で爆撃する。クールタイム1。", s2: ["西ノ村の襲撃", 162, "holy"], d2: "西ノ村の勢いで敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["天と地の主", "自分の攻撃は状態異常耐性・無効化を無視する。ツガイの絆：自分以外の黄泉のツガイの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B170_7_NAMES = ["ガブリエル（黄泉のツガイ）", "ガブリエル", "がぶりえる", "GabrielYomi"];
export function b170_7Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "上顎と下顎のツガイ", classId: "monster", elementId: "creepy", subElementId: "dark", hp: 268, atk: 47, spd: 39, form: "humanoid", species: "ytgabriel", skin: "#ffe3d0", hair: "#2a1a3a", primary: "#14101f", secondary: "#3a2a5a", accent: "#d43a2a", s1: ["ガブリエル一世の顎", 290, "creepy"], d1: "巨大な上顎で敵1体を近距離から噛み砕く。20%の確率で相手を恐怖状態にする。クールタイム1。", s2: ["多眼の咆哮", 160, "dark"], d2: "多眼の球体の咆哮で敵全体を遠距離から打つ。20%の確率で相手を幻状態にする。", ab: ["ガブちゃんのツガイ", "HPが0になると、敵全体に120のダメージを与える。ツガイの絆：自分以外の黄泉のツガイの味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B170_8_NAMES = ["水之江梅", "みずのえうめ", "ミズノエウメ", "梅", "うめ", "UmeMizunoe"];
export function b170_8Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "国語の天才書記", classId: "mage", elementId: "wind", subElementId: "lovely", hp: 250, atk: 44, spd: 44, form: "humanoid", species: "anaume", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a3a6b", secondary: "#f2f2f2", accent: "#f28cb8", s1: ["文学賞の文章", 278, "wind"], d1: "文学賞級の文章の力で敵1体を遠距離から打つ。20%の確率で相手を混乱状態にする。", s2: ["書記の議事録回復", 148, "lovely"], d2: "丁寧な議事録で味方全体のHPを148回復する。", ab: ["理系壊滅", "状態異常が治るとHPが最大HPの1/4回復する。生徒会の絆：自分以外の生徒会にも穴はある！の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B170_9_NAMES = ["陸奥こまろ", "みちのくこまろ", "ミチノクコマロ", "こまろ", "KomaroMichinoku"];
export function b170_9Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "小っちゃな捨て猫庶務", classId: "priest", elementId: "lovely", subElementId: "earth", hp: 248, atk: 43, spd: 42, form: "humanoid", species: "anakomaro", skin: "#ffe3d0", hair: "#a87a4a", primary: "#f2e8d8", secondary: "#8a5a3a", accent: "#f28cb8", s1: ["庶務の書類運び", 272, "lovely"], d1: "山ほどの書類を運んで敵1体を近距離から打つ。", s2: ["捨て猫のうるうる回復", 152, "earth"], d2: "うるうるした瞳で味方全体のHPを152回復する。クールタイム1。", ab: ["小動物系庶務", "味方の能力が1段階アップしているごとに、被ダメが3%減る。生徒会の絆：自分以外の生徒会にも穴はある！の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B170_10_NAMES = ["古都吹寿子", "ことぶきひさこ", "コトブキヒサコ", "寿子", "ひさこ", "HisakoKotobuki"];
export function b170_10Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "カリスマ生徒会長", classId: "hero", elementId: "brave", subElementId: "lovely", hp: 260, atk: 46, spd: 45, form: "humanoid", species: "anahisako", skin: "#ffe3d0", hair: "#6b3a2a", primary: "#2a3a6b", secondary: "#f2f2f2", accent: "#d43a2a", s1: ["会長のカリスマ", 288, "brave"], d1: "カリスマ生徒会長の一撃で敵1体を近距離から打つ。クールタイム1。", s2: ["生徒会長の号令嵐", 158, "lovely"], d2: "会長の号令で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["成績優秀スポーツ万能", "敵カードが全て健在の間、与ダメが30%アップする。生徒会の絆：自分以外の生徒会にも穴はある！の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B170_11_NAMES = ["照井有栖", "てるいありす", "テルイアリス", "有栖", "ありす", "ArisuTerui"];
export function b170_11Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "怖くて優しい会計", classId: "mage", elementId: "psycho", subElementId: "dark", hp: 254, atk: 45, spd: 43, form: "humanoid", species: "anaarisu", skin: "#ffe3d0", hair: "#1a1a22", primary: "#f2f2f2", secondary: "#2a4d4a", accent: "#7cc7ff", s1: ["会計の監査", 284, "psycho"], d1: "厳しい監査の眼差しで敵1体を遠距離から打つ。与ダメがアップしているカードに攻撃すると、必ず状態異常がかかる。相手を混乱状態にする。", s2: ["予算の圧縮嵐", 154, "dark"], d2: "予算圧縮の圧で敵全体を遠距離から打つ。20%の確率で相手を封印状態にする。", ab: ["判断力と行動力", "相手の攻撃力・威力アップ効果を無効化する。生徒会の絆：自分以外の生徒会にも穴はある！の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B170_12_NAMES = ["尾鳥たん", "おとりたん", "オトリタン", "たん", "TanOtori"];
export function b170_12Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "生意気可愛い広報", classId: "ranger", elementId: "wind", subElementId: "faker", hp: 248, atk: 44, spd: 48, form: "humanoid", species: "anatan", skin: "#ffe3d0", hair: "#f2d38a", primary: "#2a3a6b", secondary: "#f2f2f2", accent: "#f2c94c", s1: ["広報のポスター", 276, "wind"], d1: "広報ポスターを掲げて敵1体を遠距離から打つ。", s2: ["生意気な挑発嵐", 150, "faker"], d2: "生意気な挑発で敵全体を遠距離から打つ。20%の確率で相手を激怒状態にする。", ab: ["美少年広報", "攻撃後に追加で1ダメージを与える。生徒会の絆：自分以外の生徒会にも穴はある！の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B170_13_NAMES = ["平塚敏深", "ひらつかさとみ", "ヒラツカサトミ", "敏深", "さとみ", "SatomiHiratsuka"];
export function b170_13Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "生物の担任教師", classId: "priest", elementId: "leaf", subElementId: "lovely", hp: 256, atk: 44, spd: 40, form: "humanoid", species: "anasatomi", skin: "#ffe3d0", hair: "#6b3a2a", primary: "#f2f2f2", secondary: "#4a6b4a", accent: "#a8e063", s1: ["生物の授業", 274, "leaf"], d1: "生物の授業の知識で敵1体を遠距離から打つ。20%の確率で相手を毒状態にする。", s2: ["担任の進路指導回復", 154, "lovely"], d2: "進路指導の励ましで味方全体のHPを154回復する。", ab: ["恥ずかしがりな担任", "毎ターン終了時、HPが60回復する。生徒会の絆：自分以外の生徒会にも穴はある！の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B170_14_NAMES = ["水之江松", "みずのえしょう", "ミズノエショウ", "松", "しょう", "ShouMizunoe"];
export function b170_14Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "海外帰りの姉ハッカー", classId: "mage", elementId: "thunder", subElementId: "metal", hp: 258, atk: 46, spd: 46, form: "humanoid", species: "anashou", skin: "#ffe3d0", hair: "#1a1a22", primary: "#14141c", secondary: "#2a2a3a", accent: "#7cc7ff", s1: ["ハッキングの嵐", 286, "thunder"], d1: "大手IT企業のハッカーの腕で敵1体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["姉の帰国サプライズ", 156, "metal"], d2: "帰国のサプライズで敵全体を遠距離から打つ。", ab: ["梅の姉", "ダメージを受けるたびに、与えるダメージが1.03倍ずつ上がる。生徒会の絆：自分以外の生徒会にも穴はある！の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B170_15_NAMES = ["古都吹真幸", "ことぶきまゆき", "コトブキマユキ", "真幸", "まゆき", "MayukiKotobuki"];
export function b170_15Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "食事処寿の女将", classId: "priest", elementId: "flame", subElementId: "lovely", hp: 262, atk: 45, spd: 41, form: "humanoid", species: "anamayuki", skin: "#ffe3d0", hair: "#4a3220", primary: "#2a4d8a", secondary: "#f2e8d8", accent: "#f28cb8", s1: ["女将の定食", 280, "flame"], d1: "食事処「寿」の定食の湯気で敵1体を近距離から打つ。20%の確率で相手をやけど状態にする。", s2: ["母の手料理回復", 156, "lovely"], d2: "母の手料理で味方全体のHPを156回復する。クールタイム1。", ab: ["若々しい母", "味方のHPを回復すると、自分もその半分回復する。生徒会の絆：自分以外の生徒会にも穴はある！の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B170_16_NAMES = ["青木タツコ", "あおきたつこ", "アオキタツコ", "タツコ", "たつこ", "TatsukoAoki"];
export function b170_16Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ロボット研究会会長", classId: "mage", elementId: "metal", subElementId: "thunder", hp: 252, atk: 45, spd: 44, form: "humanoid", species: "anatatsuko", skin: "#ffe3d0", hair: "#7cc7e8", primary: "#f2f2f2", secondary: "#2a4d4a", accent: "#f2c94c", s1: ["自作ロボットの突撃", 284, "metal"], d1: "自作ロボットを突撃させて敵1体を近距離から打つ。この攻撃は相手の属性相性を無視する。", s2: ["コンセント髪の放電嵐", 154, "thunder"], d2: "髪先のコンセントから放電して敵全体を遠距離から打つ。20%の確率で相手を麻痺状態にする。", ab: ["ロボ研の会長", "変身後・合体後・メガシンカした相手へのダメージが2倍になる。生徒会の絆：自分以外の生徒会にも穴はある！の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B170_17_NAMES = ["梶リュウジ", "かじりゅうじ", "カジリュウジ", "リュウジ", "りゅうじ", "RyujiKaji"];
export function b170_17Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "ロボ研の後輩", classId: "ranger", elementId: "metal", subElementId: "earth", hp: 250, atk: 44, spd: 42, form: "humanoid", species: "anaryuji", skin: "#ffe3d0", hair: "#6b3a2a", primary: "#1a1a22", secondary: "#3a3a45", accent: "#a8e063", s1: ["ラジコンロボ操作", 276, "metal"], d1: "ラジコンロボを操作して敵1体を遠距離から打つ。HPが半分以上のとき威力276、半分以下になると威力220。", s2: ["部室占拠の失敗嵐", 148, "earth"], d2: "部室占拠の騒ぎで敵全体を近距離から打つ。20%の確率で相手を混乱状態にする。", ab: ["有栖を恐れる後輩", "状態異常の間、与ダメが1.5倍になる。生徒会の絆：自分以外の生徒会にも穴はある！の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B170_18_NAMES = ["蛇目わに", "じゃのめわに", "ジャノメワニ", "わに", "WaniJanome"];
export function b170_18Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "生物部部長", classId: "mage", elementId: "leaf", subElementId: "creepy", hp: 254, atk: 45, spd: 39, form: "humanoid", species: "anawani", skin: "#ffe3d0", hair: "#2a5a3a", primary: "#3a6b4a", secondary: "#f2f2f2", accent: "#a8e063", s1: ["蛇と蛙の生物部", 282, "leaf"], d1: "肩の蛇と蛙と共に敵1体を近距離から打つ。20%の確率で相手を毒状態にする。", s2: ["蜂の巣相談嵐", 152, "creepy"], d2: "蜂の巣の相談の騒ぎで敵全体を遠距離から打つ。20%の確率で相手を恐怖状態にする。", ab: ["爬虫類と一緒", "状態異常になると、目の前の相手も同じ状態異常になる。生徒会の絆：自分以外の生徒会にも穴はある！の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B170_19_NAMES = ["月岡つかさ", "つきおかつかさ", "ツキオカツカサ", "つかさ", "TsukasaTsukioka"];
export function b170_19Card(name: string): GeneratedCard {
  return extraFixedCard(name, { epithet: "軽音部のドラマー", classId: "fighter", elementId: "thunder", subElementId: "wind", hp: 252, atk: 45, spd: 46, form: "humanoid", species: "anatsukasa", skin: "#ffe3d0", hair: "#1a1a22", primary: "#2a3a6b", secondary: "#f2f2f2", accent: "#f2c94c", s1: ["ドラムの連打", 284, "thunder"], d1: "ドラムの連打のリズムで敵1体を近距離から打つ。20%の確率で相手を麻痺状態にする。", s2: ["軽音部の演奏嵐", 156, "wind"], d2: "軽音部の演奏で敵全体を遠距離から打つ。20%の確率で相手を興奮状態にする。", ab: ["ツリ目のドラマー", "恐怖状態の間、全能力が3段階アップする。生徒会の絆：自分以外の生徒会にも穴はある！の味方が場にいるほど、与ダメが1体につき7%アップする。"] });
}
export const B170_CARDS: [string[], (name: string) => GeneratedCard][] = [[B170_0_NAMES, b170_0Card], [B170_1_NAMES, b170_1Card], [B170_2_NAMES, b170_2Card], [B170_3_NAMES, b170_3Card], [B170_4_NAMES, b170_4Card], [B170_5_NAMES, b170_5Card], [B170_6_NAMES, b170_6Card], [B170_7_NAMES, b170_7Card], [B170_8_NAMES, b170_8Card], [B170_9_NAMES, b170_9Card], [B170_10_NAMES, b170_10Card], [B170_11_NAMES, b170_11Card], [B170_12_NAMES, b170_12Card], [B170_13_NAMES, b170_13Card], [B170_14_NAMES, b170_14Card], [B170_15_NAMES, b170_15Card], [B170_16_NAMES, b170_16Card], [B170_17_NAMES, b170_17Card], [B170_18_NAMES, b170_18Card], [B170_19_NAMES, b170_19Card]];
export function batch170Card(name: string): GeneratedCard | null { for (const [names, make] of B170_CARDS) { if (names.includes(name)) return make(name); } return null; }
export const BATCH151_CARDS: [string[], (name: string) => GeneratedCard][] = [[B151_0_NAMES, b151_0Card], [B151_1_NAMES, b151_1Card], [B151_2_NAMES, b151_2Card], [B151_3_NAMES, b151_3Card], [B151_4_NAMES, b151_4Card], [B151_5_NAMES, b151_5Card], [B151_6_NAMES, b151_6Card], [B151_7_NAMES, b151_7Card], [B151_8_NAMES, b151_8Card], [B151_9_NAMES, b151_9Card], [B151_10_NAMES, b151_10Card], [B151_11_NAMES, b151_11Card], [B151_12_NAMES, b151_12Card], [B151_13_NAMES, b151_13Card], [B151_14_NAMES, b151_14Card], [B151_15_NAMES, b151_15Card], [B151_16_NAMES, b151_16Card], [B151_17_NAMES, b151_17Card], [B151_18_NAMES, b151_18Card], [B151_19_NAMES, b151_19Card]];
export function batch151Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH151_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
export const BATCH133_CARDS: [string[], (name: string) => GeneratedCard][] = [[B133_0_NAMES, b133_0Card], [B133_1_NAMES, b133_1Card], [B133_2_NAMES, b133_2Card], [B133_3_NAMES, b133_3Card], [B133_4_NAMES, b133_4Card], [B133_5_NAMES, b133_5Card], [B133_6_NAMES, b133_6Card], [B133_7_NAMES, b133_7Card], [B133_8_NAMES, b133_8Card], [B133_9_NAMES, b133_9Card], [B133_10_NAMES, b133_10Card], [B133_11_NAMES, b133_11Card], [B133_12_NAMES, b133_12Card], [B133_13_NAMES, b133_13Card], [B133_14_NAMES, b133_14Card], [B133_15_NAMES, b133_15Card], [B133_16_NAMES, b133_16Card], [B133_17_NAMES, b133_17Card], [B133_18_NAMES, b133_18Card], [B133_19_NAMES, b133_19Card]];
export function batch133Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH133_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
export const BATCH88_CARDS: [string[], (name: string) => GeneratedCard][] = [[MSITEAYA_NAMES, msiteayaCard], [MSITETSUYUNO_NAMES, msitetsuyunoCard], [MSITESARINA_NAMES, msitesarinaCard], [MSITEASAHI_NAMES, msiteasahiCard], [MSITENIJIMI_NAMES, msitenijimiCard], [MSITEANDO_NAMES, msiteandoCard], [MSITEMIHARU_NAMES, msitemiharuCard], [MSITESHIZUKA_NAMES, msiteshizukaCard], [MSITENANA_NAMES, msitenanaCard], [MSITEORIBE_NAMES, msiteoribeCard], [MSITEKANAME_NAMES, msitekanameCard], [MSITEKIYOHARU_NAMES, msitekiyoharuCard], [MSITEKOSAME_NAMES, msitekosameCard], [MSITEMANAGER_NAMES, msitemanagerCard], [BLISAGI_NAMES, blisagiCard], [BLBACHIRA_NAMES, blbachiraCard], [BLKUNIGAMI_NAMES, blkunigamiCard], [BLCHIGIRI_NAMES, blchigiriCard], [BLGAGAMARU_NAMES, blgagamaruCard], [BLRAICHI_NAMES, blraichiCard]];
export function batch88Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH88_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
export const BATCH87_CARDS: [string[], (name: string) => GeneratedCard][] = [[MGSNOWWHITE_NAMES, mgsnowwhiteCard], [MGRIPPLE_NAMES, mgrippleCard], [MGLAPUCELLE_NAMES, mglapucelleCard], [MGTOPSPEED_NAMES, mgtopspeedCard], [MGRULER_NAMES, mgrulerCard], [MGSWIMSWIM_NAMES, mgswimswimCard], [MGMINAEL_NAMES, mgminaelCard], [MGYUNAEL_NAMES, mgyunaelCard], [MGTAMA_NAMES, mgtamaCard], [MGNEMURIN_NAMES, mgnemurinCard], [MGSISTERNANA_NAMES, mgsisternanaCard], [MGWEISS_NAMES, mgweissCard], [MGCRANBERRY_NAMES, mgcranberryCard], [MGHARDGOREALICE_NAMES, mghardgorealiceCard], [MGCALAMITYMARY_NAMES, mgcalamitymaryCard], [MGMAGICALOID44_NAMES, mgmagicaloid44Card], [MGFAV_NAMES, mgfavCard], [MGPFLE_NAMES, mgpfleCard], [MGSHADOWGALE_NAMES, mgshadowgaleCard], [MGPETCHKA_NAMES, mgpetchkaCard]];
export function batch87Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH87_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
export const BATCH86_CARDS: [string[], (name: string) => GeneratedCard][] = [[BSFUKAZAWA_NAMES, bsfukazawaCard], [BSTAJIMA_NAMES, bstajimaCard], [BSNABAE_NAMES, bsnabaeCard], [BSARAYA_NAMES, bsarayaCard], [BSIWASA_NAMES, bsiwasaCard], [BSMONMA_NAMES, bsmonmaCard], [BSMIYAGAWA_NAMES, bsmiyagawaCard], [BSSHIMIZU_NAMES, bsshimizuCard], [BSOKADA_NAMES, bsokadaCard], [BSAOI_NAMES, bsaoiCard], [KDMARIN_NAMES, kdmarinCard], [KDWAKANA_NAMES, kdwakanaCard], [KDSAJUNA_NAMES, kdsajunaCard], [KDSHINJU_NAMES, kdshinjuCard], [KDNOWA_NAMES, kdnowaCard], [KDKAORU_NAMES, kdkaoruCard], [KDSOICHIRO_NAMES, kdsoichiroCard], [KDSUZUKA_NAMES, kdsuzukaCard], [KDSHIZUKU_NAMES, kdshizukuCard], [KDLIZ_NAMES, kdlizCard]];
export function batch86Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH86_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
export const BATCH85_CARDS: [string[], (name: string) => GeneratedCard][] = [[HJMIYATA_NAMES, hjmiyataCard], [HJTAKAMURA_NAMES, hjtakamuraCard], [HJKIMURA_NAMES, hjkimuraCard], [HJAOKI_NAMES, hjaokiCard], [HJITAGAKI_NAMES, hjitagakiCard], [HJKAMOGAWA_NAMES, hjkamogawaCard], [HJYAGI_NAMES, hjyagiCard], [HJFUJII_NAMES, hjfujiiCard], [HJMASHIBA_NAMES, hjmashibaCard], [HJSENDO_NAMES, hjsendoCard], [HJDATE_NAMES, hjdateCard], [HJVOLG_NAMES, hjvolgCard], [HJRICARDO_NAMES, hjricardoCard], [HJKUMI_NAMES, hjkumiCard], [HJHIROKO_NAMES, hjhirokoCard], [HJYAMADA_NAMES, hjyamadaCard], [HJSAWAMURA_NAMES, hjsawamuraCard], [BSMARUO_NAMES, bsmaruoCard], [BSTAKAZAKI_NAMES, bstakazakiCard], [BSEGAWA_NAMES, bsegawaCard]];
export function batch85Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH85_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
export const BATCH84_CARDS: [string[], (name: string) => GeneratedCard][] = [[TPKAWAMURA_NAMES, tpkawamuraCard], [TPMOMOSHIRO_NAMES, tpmomoshiroCard], [TPKAIDO_NAMES, tpkaidoCard], [TPATOBE_NAMES, tpatobeCard], [TPOSHITARI_NAMES, tposhitariCard], [TPMUKAHI_NAMES, tpmukahiCard], [TPSHISHIDO_NAMES, tpshishidoCard], [TPAKUTAGAWA_NAMES, tpakutagawaCard], [TPKABAJI_NAMES, tpkabajiCard], [TPHIYOSHI_NAMES, tphiyoshiCard], [TPYUKIMURA_NAMES, tpyukimuraCard], [TPSANADA_NAMES, tpsanadaCard], [TPYANAGI_NAMES, tpyanagiCard], [TPMARUI_NAMES, tpmaruiCard], [TPJACKAL_NAMES, tpjackalCard], [TPNIOU_NAMES, tpniouCard], [TPYAGYU_NAMES, tpyagyuCard], [TPKIRIHARA_NAMES, tpkiriharaCard], [TPSHIRAISHI_NAMES, tpshiraishiCard], [HJIPPO_NAMES, hjippoCard]];
export function batch84Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH84_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
export const BATCH83_CARDS: [string[], (name: string) => GeneratedCard][] = [[SDMIYAGI_NAMES, sdmiyagiCard], [SDKOGURE_NAMES, sdkogureCard], [SDHARUKO_NAMES, sdharukoCard], [SDAYAKO_NAMES, sdayakoCard], [SDANZAI_NAMES, sdanzaiCard], [SDUOZUMI_NAMES, sduozumiCard], [SDSENDOH_NAMES, sdsendohCard], [SDFUJIMA_NAMES, sdfujimaCard], [SDHANAGATA_NAMES, sdhanagataCard], [SDMAKI_NAMES, sdmakiCard], [SDKIYOTA_NAMES, sdkiyotaCard], [SDJIN_NAMES, sdjinCard], [SDSAWAKITA_NAMES, sdsawakitaCard], [SDKAWATA_NAMES, sdkawataCard], [TPRYOMA_NAMES, tpryomaCard], [TPTEZUKA_NAMES, tptezukaCard], [TPFUJI_NAMES, tpfujiCard], [TPKIKUMARU_NAMES, tpkikumaruCard], [TPOISHI_NAMES, tpoishiCard], [TPINUI_NAMES, tpinuiCard]];
export function batch83Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH83_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
export const BATCH82_CARDS: [string[], (name: string) => GeneratedCard][] = [[KBTAKAO_NAMES, kbtakaoCard], [KBIMAYOSHI_NAMES, kbimayoshiCard], [KBSAKURAI_NAMES, kbsakuraiCard], [KBWAKAMATSU_NAMES, kbwakamatsuCard], [KBSUSA_NAMES, kbsusaCard], [KBHIMURO_NAMES, kbhimuroCard], [KBOKAMURA_NAMES, kbokamuraCard], [KBRYUWEI_NAMES, kbryuweiCard], [KBFUKUI_NAMES, kbfukuiCard], [KBMIBUCHI_NAMES, kbmibuchiCard], [KBHAYAMA_NAMES, kbhayamaCard], [KBNEBUYA_NAMES, kbnebuyaCard], [KBMAYUZUMI_NAMES, kbmayuzumiCard], [KBNIJIMURA_NAMES, kbnijimuraCard], [KBHANAMIYA_NAMES, kbhanamiyaCard], [KBKIYOSHI_NAMES, kbkiyoshiCard], [SDSAKURAGI_NAMES, sdsakuragiCard], [SDRUKAWA_NAMES, sdrukawaCard], [SDAKAGI_NAMES, sdakagiCard], [SDMITSUI_NAMES, sdmitsuiCard]];
export function batch82Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH82_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
export const BATCH81_CARDS: [string[], (name: string) => GeneratedCard][] = [[KBKUROKO_NAMES, kbkurokoCard], [KBKAGAMI_NAMES, kbkagamiCard], [KBRIKO_NAMES, kbrikoCard], [KBHYUGA_NAMES, kbhyugaCard], [KBIZUKI_NAMES, kbizukiCard], [KBKOGANEI_NAMES, kbkoganeiCard], [KBMITOBE_NAMES, kbmitobeCard], [KBTSUCHIDA_NAMES, kbtsuchidaCard], [KBFURIHATA_NAMES, kbfurihataCard], [KBKAWAHARA_NAMES, kbkawaharaCard], [KBFUKUDA_NAMES, kbfukudaCard], [KBKISE_NAMES, kbkiseCard], [KBMIDORIMA_NAMES, kbmidorimaCard], [KBAOMINE_NAMES, kbaomineCard], [KBMURASAKIBARA_NAMES, kbmurasakibaraCard], [KBAKASHI_NAMES, kbakashiCard], [KBMOMOI_NAMES, kbmomoiCard], [KBKASAMATSU_NAMES, kbkasamatsuCard], [KBMORIYAMA_NAMES, kbmoriyamaCard], [KBHAYAKAWA_NAMES, kbhayakawaCard]];
export function batch81Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH81_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
export const BATCH80_CARDS: [string[], (name: string) => GeneratedCard][] = [[HQAZUMANE_NAMES, hqazumaneCard], [HQSAWAMURA_NAMES, hqsawamuraCard], [HQSUGAWARA_NAMES, hqsugawaraCard], [HQENNOSHITA_NAMES, hqennoshitaCard], [HQKINOSHITA_NAMES, hqkinoshitaCard], [HQNARITA_NAMES, hqnaritaCard], [HQSHIMIZU_NAMES, hqshimizuCard], [HQYACHI_NAMES, hqyachiCard], [HQUKAI_NAMES, hqukaiCard], [HQTAKEDA_NAMES, hqtakedaCard], [HQOIKAWA_NAMES, hqoikawaCard], [HQIWAIZUMI_NAMES, hqiwaizumiCard], [HQKUNIMI_NAMES, hqkunimiCard], [HQKINDAICHI_NAMES, hqkindaichiCard], [HQUSHIJIMA_NAMES, hqushijimaCard], [HQTENDO_NAMES, hqtendoCard], [HQGOSHIKI_NAMES, hqgoshikiCard], [HQSHIRABU_NAMES, hqshirabuCard], [HQOHIRA_NAMES, hqohiraCard], [HQYAMAGATA_NAMES, hqyamagataCard]];
export function batch80Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH80_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
export const BATCH79_CARDS: [string[], (name: string) => GeneratedCard][] = [[MDRYOKA_NAMES, mdryokaCard], [MDEMA_NAMES, mdemaCard], [MDNACHIMARIO_NAMES, mdnachimarioCard], [MDSUZU_NAMES, mdsuzuCard], [MDRINNA_NAMES, mdrinnaCard], [MDIRUKA_NAMES, mdirukaCard], [MDMIKA_NAMES, mdmikaCard], [MDTAKAMINE_NAMES, mdtakamineCard], [MDMINORU_NAMES, mdminoruCard], [MDSAKURA_NAMES, mdsakuraCard], [MDYUUNA_NAMES, mdyuunaCard], [MDUOBUCHI_NAMES, mduobuchiCard], [MDRIO_NAMES, mdrioCard], [MDMINAMI_NAMES, mdminamiCard], [HQHINATA_NAMES, hqhinataCard], [HQKAGEYAMA_NAMES, hqkageyamaCard], [HQTSUKISHIMA_NAMES, hqtsukishimaCard], [HQYAMAGUCHI_NAMES, hqyamaguchiCard], [HQNISHINOYA_NAMES, hqnishinoyaCard], [HQTANAKA_NAMES, hqtanakaCard]];
export function batch79Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH79_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
export const BATCH78_CARDS: [string[], (name: string) => GeneratedCard][] = [[SGOKABE_NAMES, sgokabeCard], [SGKURISU_NAMES, sgkurisuCard], [SGMAYURI_NAMES, sgmayuriCard], [SGITARU_NAMES, sgitaruCard], [SGSUZUHA_NAMES, sgsuzuhaCard], [SGRUKA_NAMES, sgrukaCard], [SGFARIS_NAMES, sgfarisCard], [SGMOEKA_NAMES, sgmoekaCard], [SGYUUGO_NAMES, sgyuugoCard], [SGNAE_NAMES, sgnaeCard], [SGTITOR_NAMES, sgtitorCard], [SGNAKABACHI_NAMES, sgnakabachiCard], [SGMAHO_NAMES, sgmahoCard], [SGYUKI_NAMES, sgyukiCard], [SGKAGARI_NAMES, sgkagariCard], [SGLESKINEN_NAMES, sgleskinenCard], [MDINORI_NAMES, mdinoriCard], [MDTSUKASA_NAMES, mdtsukasaCard], [MDHIKARU_NAMES, mdhikaruCard], [MDJUN_NAMES, mdjunCard]];
export function batch78Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH78_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
export const BATCH77_CARDS: [string[], (name: string) => GeneratedCard][] = [[NWTADAYOSHI_NAMES, nwtadayoshiCard], [NWSADAMUNE_NAMES, nwsadamuneCard], [NWICHIKAWA_NAMES, nwichikawaCard], [NWYUKIYASU_NAMES, nwyukiyasuCard], [NWTADATSUNE_NAMES, nwtadatsuneCard], [NWNORIMITSU_NAMES, nwnorimitsuCard], [YCKOU_NAMES, yckouCard], [YCNAZUNA_NAMES, ycnazunaCard], [YCAKIRA_NAMES, ycakiraCard], [YCSERI_NAMES, ycseriCard], [YCMAHIRU_NAMES, ycmahiruCard], [YCANKO_NAMES, ycankoCard], [YCNIKO_NAMES, ycnikoCard], [YCKABURA_NAMES, yckaburaCard], [YCKYOKO_NAMES, yckyokoCard], [YCMIDORI_NAMES, ycmidoriCard], [YCHATSUKA_NAMES, ychatsukaCard], [YCSUSUKI_NAMES, ycsusukiCard], [YCKIYOSUMI_NAMES, yckiyosumiCard], [YCHARU_NAMES, ycharuCard]];
export function batch77Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH77_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
export const BATCH76_CARDS: [string[], (name: string) => GeneratedCard][] = [[SFEMILE_NAMES, sfemileCard], [SFEWEN_NAMES, sfewenCard], [SFGEORGE_NAMES, sfgeorgeCard], [SFMARTHA_NAMES, sfmarthaCard], [SFDEMETRIUS_NAMES, sfdemetriusCard], [SFMATTHEW_NAMES, sfmatthewCard], [SFBILLY_NAMES, sfbillyCard], [SFKEITH_NAMES, sfkeithCard], [SFJEEVES_NAMES, sfjeevesCard], [SFSHARON_NAMES, sfsharonCard], [NWTOKIYUKI_NAMES, nwtokiyukiCard], [NWYORISHIGE_NAMES, nwyorishigeCard], [NWSHIZUKU_NAMES, nwshizukuCard], [NWKOJIRO_NAMES, nwkojiroCard], [NWAYAKO_NAMES, nwayakoCard], [NWGENBA_NAMES, nwgenbaCard], [NWFUBUKI_NAMES, nwfubukiCard], [NWTOKITSUGU_NAMES, nwtokitsuguCard], [NWTAKATOKI_NAMES, nwtakatokiCard], [NWTAKAUJI_NAMES, nwtakaujiCard]];
export function batch76Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH76_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
export const BATCH75_CARDS: [string[], (name: string) => GeneratedCard][] = [[RAYCALDINA_NAMES, raycaldinaCard], [RAYLANTIS_NAMES, raylantisCard], [RAYEAGLE_NAMES, rayeagleCard], [RAYGEO_NAMES, raygeoCard], [RAYZETA_NAMES, rayzetaCard], [RAYTATRA_NAMES, raytatraCard], [AHTAIKI_NAMES, ahtaikiCard], [AHCHINATSU_NAMES, ahchinatsuCard], [AHHINA_NAMES, ahhinaCard], [AHKYO_NAMES, ahkyoCard], [AHHARYU_NAMES, ahharyuCard], [AHAYAME_NAMES, ahayameCard], [AHYUSA_NAMES, ahyusaCard], [AHHYODO_NAMES, ahhyodoCard], [AHKISHI_NAMES, ahkishiCard], [AHCHIHARU_NAMES, ahchiharuCard], [AHCHIKAGE_NAMES, ahchikageCard], [AHSAKI_NAMES, ahsakiCard], [AHDAIKI_NAMES, ahdaikiCard], [AHHINAOBA_NAMES, ahhinaobaCard]];
export function batch75Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH75_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
export const BATCH74_CARDS: [string[], (name: string) => GeneratedCard][] = [[KKHIROSHI_NAMES, kkhiroshiCard], [KKKAMIJO_NAMES, kkkamijoCard], [KKYAMAMOTO_NAMES, kkyamamotoCard], [KKTODO_NAMES, kktodoCard], [KKRYUICHI_NAMES, kkryuichiCard], [KKRYUJI_NAMES, kkryujiCard], [KKKINOSHITA_NAMES, kkkinoshitaCard], [KKKUMADA_NAMES, kkkumadaCard], [KKONIZUKA_NAMES, kkonizukaCard], [RAYHIKARU_NAMES, rayhikaruCard], [RAYUMI_NAMES, rayumiCard], [RAYFUU_NAMES, rayfuuCard], [RAYMOKONA_NAMES, raymokonaCard], [RAYCLEF_NAMES, rayclefCard], [RAYFERIO_NAMES, rayferioCard], [RAYPRESEA_NAMES, raypreseaCard], [RAYEMERAUDE_NAMES, rayemeraudeCard], [RAYZAGATO_NAMES, rayzagatoCard], [RAYALCYONE_NAMES, rayalcyoneCard], [RAYASKOT_NAMES, rayaskotCard]];
export function batch74Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH74_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
export const BATCH73_CARDS: [string[], (name: string) => GeneratedCard][] = [[MSSLEEPY_NAMES, mssleepyCard], [MS2D_NAMES, ms2dCard], [MSMILA_NAMES, msmilaCard], [MSUGLY_NAMES, msuglyCard], [MSCORE_NAMES, mscoreCard], [KKKUNIO_NAMES, kkkunioCard], [KKRIKI_NAMES, kkrikiCard], [KKSHINJI_NAMES, kkshinjiCard], [KKMISUZU_NAMES, kkmisuzuCard], [KKSABU_NAMES, kksabuCard], [KKYAMADA_NAMES, kkyamadaCard], [KKHASEBE_NAMES, kkhasebeCard], [KKMORIMOTO_NAMES, kkmorimotoCard], [KKGODAI_NAMES, kkgodaiCard], [KKGOUDA_NAMES, kkgoudaCard], [KKGOUKETSU_NAMES, kkgouketsuCard], [KKTAIRA_NAMES, kktairaCard], [KKNISHIMURA_NAMES, kknishimuraCard], [KKSAOTOME_NAMES, kksaotomeCard], [KKMAMI_NAMES, kkmamiCard]];
export function batch73Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH73_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}

export const BATCH59_CARDS: [string[], (name: string) => GeneratedCard][] = [[SPTATARIME_NAMES, sptatarimeCard], [SPTTAKOWASA_NAMES, spttakowasaCard], [SPTDJTAKOWASA_NAMES, sptdjtakowasaCard], [SPTKUMA_NAMES, sptkumaCard], [SPTDOWNY_NAMES, sptdownyCard], [SPTBUKICHI_NAMES, sptbukichiCard], [SPTPARUKO_NAMES, sptparukoCard], [SPTAGENT3_NAMES, sptagent3Card], [SPTAGENT8_NAMES, sptagent8Card], [SPTAGENT4_NAMES, sptagent4Card], [SPTKOJAKE_NAMES, sptkojakeCard], [HBRRUKA_NAMES, hbrrukaCard], [HBRYUKI_NAMES, hbryukiCard], [HBRMEGUMI_NAMES, hbrmegumiCard], [HBRTSUKASA_NAMES, hbrtsukasaCard], [HBRKAREN_NAMES, hbrkarenCard], [HBRTAMA_NAMES, hbrtamaCard], [HBRERIKA_NAMES, hbrerikaCard], [HBRICHIGO_NAMES, hbrichigoCard], [HBRSUMOMO_NAMES, hbrsumomoCard]];
export function batch59Card(name: string): GeneratedCard | null {
  for (const [names, make] of BATCH59_CARDS) {
    if (names.includes(name)) return make(name);
  }
  return null;
}
