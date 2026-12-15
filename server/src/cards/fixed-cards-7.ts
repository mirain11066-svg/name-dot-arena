// @ts-nocheck
// 固定カード（ヒーローバンクほか）（続き）
// カードデータ（作品別ファイル。旧 generate.ts L74016-L74423）。
// 対戦・召喚では generate.ts が全作品ファイルを読み込むため、
// この作品のカードも常に対戦に反映される。
import { extraFixedCard } from "../card-core";
import { ALIAS_CANONICAL } from "./alias-register";
import { ACNOLOGIA_NAMES, ALPHYSDR_NAMES, AQUARIUS_NAMES, ASGOREDR_NAMES, AUGUST_NAMES,
  AZEAL_NAMES, BERDLY_NAMES, BRANDISH_NAMES, CANA_NAMES, CAROL_NAMES, CHARLE_NAMES, CHERIA_NAMES,
  COBRA_NAMES, DESS_NAMES, DIMARIA_NAMES, ELFMAN_NAMES, ELNINA_NAMES, ERZA_NAMES, FROSCH_NAMES,
  GAJEEL_NAMES, GERSON_NAMES, GILDARTS_NAMES, GODSERENA_NAMES, GRANDEENEY_NAMES, GRAY_NAMES,
  HADES_FT_NAMES, HAPPY_NAMES, HATHY_NAMES, ICHIYA_NAMES, IGNEEL_NAMES, INVEL_NAMES, IRENE_NAMES,
  JACKAL_NAMES, JELLAL_NAMES, JEVIL_NAMES, JIGSAW_NAMES, JUVIA_NAMES, KINGDR_NAMES, KNIGHTDR_NAMES,
  KRIS_NAMES, KYOKA_NAMES, LANCER_NAMES, LANINO_NAMES, LARCADE_NAMES, LAXUS_NAMES, LECTOR_NAMES,
  LEVY_NAMES, LILY_NAMES, LISANNA_NAMES, LOKE_NAMES, LUCY_FT_NAMES, LYON_NAMES, MAKAROV_NAMES,
  MARDE_NAMES, MAVIS_NAMES, MEREDY_NAMES, METALLICANA_NAMES, MIDNIGHT_NAMES, MINERVA_FT_NAMES,
  MIRAJANE_NAMES, MYSTOGAN_NAMES, NATSU_NAMES, NOELLE_DR_NAMES, PAPYDR_NAMES, PORLYUSICA_NAMES,
  QUEENDR_NAMES, RALSEI_NAMES, ROGUE_NAMES, ROUXLS_NAMES, RUDINN_NAMES, RUDY_NAMES, SANSDR_NAMES,
  SEAM_NAMES, SILVER_NAMES, SORANO_NAMES, SPAMTON_NAMES, STING_NAMES, SUSIE_NAMES, SWATCH_NAMES,
  TASQUE_NAMES, TAURUS_NAMES, TEMMIE_NAMES, TENNA_NAMES, TORIELDR_NAMES, ULTEAR_NAMES, UL_NAMES,
  UNDYDR_NAMES, VIRGO_NAMES, WENDY_NAMES, YUKINO_NAMES, ZEREF_NAMES } from "./fixed-cards-5";
import { FE_ALFONSE_NAMES, FE_ALM_NAMES, FE_ANNA_NAMES, FE_AZURA_NAMES, FE_BLACKKNIGHT_NAMES,
  FE_BYLESS_NAMES, FE_BYLETH_NAMES, FE_CELICA_NAMES, FE_CHROM_NAMES, FE_CLAUDE_NAMES,
  FE_CORRIN_NAMES, FE_DIMITRI_NAMES, FE_EDELGARD_NAMES, FE_EIRIKA_NAMES, FE_ELIWOOD_NAMES,
  FE_EPHRAIM_NAMES, FE_GHARNEF_NAMES, FE_HECTOR_NAMES, FE_IKE_NAMES, FE_LEIF_NAMES, FE_LEO_NAMES,
  FE_LUCINA_NAMES, FE_LYN_NAMES, FE_MARTH_NAMES, FE_MICAIAH_NAMES, FE_ROY_NAMES, FE_RYOMA_NAMES,
  FE_SELIPH_NAMES, FE_SHARENA_NAMES, FE_SIGURD_NAMES, FE_TAKUMI_NAMES, FE_TIKI_NAMES,
  FE_VERONICA_NAMES, FE_XANDER_NAMES, FE_ZEPHIEL_NAMES, TH_ALICE_NAMES, TH_AYA_NAMES,
  TH_CHEN_NAMES, TH_CIRNO_NAMES, TH_EIRIN_NAMES, TH_FLANDRE_NAMES, TH_IKU_NAMES, TH_JUNKO_NAMES,
  TH_KAGUYA_NAMES, TH_KANAKO_NAMES, TH_KOAKUMA_NAMES, TH_KOISHI_NAMES, TH_MAMIZOU_NAMES,
  TH_MARISA_NAMES, TH_MEILING_NAMES, TH_MOKOU_NAMES, TH_NUE_NAMES, TH_ORIN_NAMES,
  TH_PATCHOULI_NAMES, TH_RAN_NAMES, TH_REIMU_NAMES, TH_REISEN_NAMES, TH_REMILIA_NAMES,
  TH_SAKUYA_NAMES, TH_SANAE_NAMES, TH_SATORI_NAMES, TH_SEIJA_NAMES, TH_SUIKA_NAMES,
  TH_SUWAKO_NAMES, TH_TENSHI_NAMES, TH_UTSUHO_NAMES, TH_YOUMU_NAMES, TH_YUKARI_NAMES,
  TH_YUYUKO_NAMES, fealfonseCard, fealmCard, feannaCard, feazuraCard, feblackknightCard,
  febylessCard, febylethCard, fecelicaCard, fechromCard, feclaudeCard, fecorrinCard, fedimitriCard,
  feedelgardCard, feeirikaCard, feeliwoodCard, feephraimCard, fegharnefCard, fehectorCard,
  feikeCard, feleifCard, feleoCard, felucinaCard, felynCard, femarthCard, femicaiahCard, feroyCard,
  feryomaCard, feseliphCard, fesharenaCard, fesigurdCard, fetakumiCard, fetikiCard, feveronicaCard,
  fexanderCard, fezephielCard, thaliceCard, thayaCard, thchenCard, thcirnoCard, theirinCard,
  thflandreCard, thikuCard, thkaguyaCard, thkanakoCard, thkoakumaCard, thkoishiCard, thmamizouCard,
  thmarisaCard, thmeilingCard, thmokouCard, thnueCard, thorinCard, thpatchouliCard, thranCard,
  threimuCard, threisenCard, thremiliaCard, thsakuyaCard, thsanaeCard, thsatoriCard, thseijaCard,
  thsuikaCard, thsuwakoCard, thtenshiCard, thutsuhoCard, thyoumuCard, thyukariCard, thyuyukoCard } from "./fixed-cards-6";

export function thjunkoCard(name) {
  return extraFixedCard(name, { epithet: "純粋な復讐者", classId: "mage", elementId: "light", subElementId: "horror", hp: 174, atk: 31, spd: 28, form: "humanoid", species: "thjunko", skin: "#ffe0d0", hair: "#e8862a", primary: "#8a2a2a", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["純狐の純粋弾", 265, "light"], s2: ["復讐の炎", 220, "horror"], d1: "純粋を放つ遠距離攻撃", d2: "炎を放つ遠距離攻撃" });
}
export var TH_HECATIA_NAMES = ["ヘカーティア・ラピスラズリ", "ヘカーティア", "Hecatia Lapislazuli"];
export function thhecatiaCard(name) {
  return extraFixedCard(name, { epithet: "地獄の女神", classId: "mage", elementId: "dark", subElementId: "earth", hp: 176, atk: 31, spd: 28, form: "humanoid", species: "thhecatia", skin: "#ffe0d0", hair: "#c03a2a", primary: "#23232e", secondary: "#f2f2f2", accent: "#7cc7ff", s1: ["ヘカーティアの三世界弾", 260, "dark"], s2: ["地獄の炎", 215, "earth"], d1: "三世界を放つ遠距離攻撃", d2: "炎を放つ遠距離攻撃" });
}
export var TH_DOREMY_NAMES = ["ドレミー・スイート", "ドレミー", "Doremy Sweet"];
export function thdoremyCard(name) {
  return extraFixedCard(name, { epithet: "夢の支配者", classId: "mage", elementId: "faker", subElementId: "dark", hp: 166, atk: 28, spd: 28, form: "humanoid", species: "thdoremy", skin: "#ffe0d0", hair: "#23232e", primary: "#f2f2f2", secondary: "#26355e", accent: "#f06292", s1: ["ドレミーの夢弾", 240, "faker"], s2: ["悪夢の再現", 205, "dark"], d1: "夢を放つ遠距離攻撃", d2: "悪夢を映す遠距離攻撃" });
}
export var TH_SUMIREKO_NAMES = ["宇佐見菫子", "菫子", "Sumireko Usami"];
export function thsumirekoCard(name) {
  return extraFixedCard(name, { epithet: "超能力の女子高生", classId: "mage", elementId: "faker", subElementId: "thunder", hp: 164, atk: 27, spd: 29, form: "humanoid", species: "thsumireko", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#5d4037", secondary: "#f2f2f2", accent: "#b39ddb", s1: ["菫子のサイキック", 235, "faker"], s2: ["スマホ撮影", 190, "thunder"], d1: "超能力を放つ遠距離攻撃", d2: "撮影で攻める遠距離攻撃" });
}
export var TH_OKINA_NAMES = ["摩多羅隠岐奈", "隠岐奈", "Okina Matara"];
export function thokinaCard(name) {
  return extraFixedCard(name, { epithet: "絶対秘神", classId: "mage", elementId: "earth", subElementId: "faker", hp: 172, atk: 30, spd: 27, form: "humanoid", species: "thokina", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#2e7d5b", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["隠岐奈の背後の扉", 255, "earth"], s2: ["秘神の威光", 210, "light"], d1: "扉から放つ遠距離攻撃", d2: "威光を放つ遠距離攻撃" });
}
export var TH_KEIKI_NAMES = ["埴安神袿姫", "袿姫", "Keiki Haniyasushin"];
export function thkeikiCard(name) {
  return extraFixedCard(name, { epithet: "造形神", classId: "mage", elementId: "earth", subElementId: "light", hp: 170, atk: 29, spd: 27, form: "humanoid", species: "thkeiki", skin: "#ffe0d0", hair: "#7cc7ff", primary: "#f2f2f2", secondary: "#2e7d5b", accent: "#f4c92f", s1: ["袿姫の埴輪兵", 245, "earth"], s2: ["造形の槌", 205, "light"], d1: "埴輪を放つ遠距離攻撃", d2: "槌で攻める近距離攻撃" });
}
export var TH_MOMOYO_NAMES = ["姫虫百々世", "百々世", "Momoyo Himemushi"];
export function thmomoyoCard(name) {
  return extraFixedCard(name, { epithet: "大ムカデの姫", classId: "monster", elementId: "earth", subElementId: "horror", hp: 172, atk: 30, spd: 27, form: "humanoid", species: "thmomoyo", skin: "#ffe0d0", hair: "#e8e4da", primary: "#8a2a2a", secondary: "#23232e", accent: "#f4c92f", s1: ["百々世のムカデ撃", 250, "earth"], s2: ["龍の真珠", 210, "horror"], d1: "ムカデで攻める近距離攻撃", d2: "真珠を放つ遠距離攻撃" });
}
for (const list of [FE_MARTH_NAMES, FE_ROY_NAMES, FE_IKE_NAMES, FE_CHROM_NAMES, FE_LUCINA_NAMES, FE_LYN_NAMES, FE_HECTOR_NAMES, FE_ELIWOOD_NAMES, FE_EIRIKA_NAMES, FE_EPHRAIM_NAMES, FE_CELICA_NAMES, FE_ALM_NAMES, FE_BYLETH_NAMES, FE_BYLESS_NAMES, FE_DIMITRI_NAMES, FE_EDELGARD_NAMES, FE_CLAUDE_NAMES, FE_CORRIN_NAMES, FE_AZURA_NAMES, FE_RYOMA_NAMES, FE_TAKUMI_NAMES, FE_LEO_NAMES, FE_XANDER_NAMES, FE_TIKI_NAMES, FE_SIGURD_NAMES, FE_SELIPH_NAMES, FE_LEIF_NAMES, FE_MICAIAH_NAMES, FE_BLACKKNIGHT_NAMES, FE_GHARNEF_NAMES, FE_ZEPHIEL_NAMES, FE_VERONICA_NAMES, FE_ALFONSE_NAMES, FE_SHARENA_NAMES, FE_ANNA_NAMES, TH_REIMU_NAMES, TH_MARISA_NAMES, TH_SAKUYA_NAMES, TH_REMILIA_NAMES, TH_FLANDRE_NAMES, TH_PATCHOULI_NAMES, TH_YOUMU_NAMES, TH_YUYUKO_NAMES, TH_YUKARI_NAMES, TH_RAN_NAMES, TH_CHEN_NAMES, TH_ALICE_NAMES, TH_CIRNO_NAMES, TH_MEILING_NAMES, TH_KOAKUMA_NAMES, TH_SUIKA_NAMES, TH_REISEN_NAMES, TH_EIRIN_NAMES, TH_KAGUYA_NAMES, TH_MOKOU_NAMES, TH_AYA_NAMES, TH_SANAE_NAMES, TH_KANAKO_NAMES, TH_SUWAKO_NAMES, TH_IKU_NAMES, TH_TENSHI_NAMES, TH_KOISHI_NAMES, TH_SATORI_NAMES, TH_ORIN_NAMES, TH_UTSUHO_NAMES, TH_NUE_NAMES, TH_MAMIZOU_NAMES, TH_SEIJA_NAMES, TH_JUNKO_NAMES, TH_HECATIA_NAMES, TH_DOREMY_NAMES, TH_SUMIREKO_NAMES, TH_OKINA_NAMES, TH_KEIKI_NAMES, TH_MOMOYO_NAMES]) {
  const canonical = list[0];
  if (!canonical)
    continue;
  for (const alias of list)
    ALIAS_CANONICAL[alias] = canonical;
}
export function generateNewBatch2Card(name) {
  if (FE_MARTH_NAMES.includes(name))
    return femarthCard(name);
  if (FE_ROY_NAMES.includes(name))
    return feroyCard(name);
  if (FE_IKE_NAMES.includes(name))
    return feikeCard(name);
  if (FE_CHROM_NAMES.includes(name))
    return fechromCard(name);
  if (FE_LUCINA_NAMES.includes(name))
    return felucinaCard(name);
  if (FE_LYN_NAMES.includes(name))
    return felynCard(name);
  if (FE_HECTOR_NAMES.includes(name))
    return fehectorCard(name);
  if (FE_ELIWOOD_NAMES.includes(name))
    return feeliwoodCard(name);
  if (FE_EIRIKA_NAMES.includes(name))
    return feeirikaCard(name);
  if (FE_EPHRAIM_NAMES.includes(name))
    return feephraimCard(name);
  if (FE_CELICA_NAMES.includes(name))
    return fecelicaCard(name);
  if (FE_ALM_NAMES.includes(name))
    return fealmCard(name);
  if (FE_BYLETH_NAMES.includes(name))
    return febylethCard(name);
  if (FE_BYLESS_NAMES.includes(name))
    return febylessCard(name);
  if (FE_DIMITRI_NAMES.includes(name))
    return fedimitriCard(name);
  if (FE_EDELGARD_NAMES.includes(name))
    return feedelgardCard(name);
  if (FE_CLAUDE_NAMES.includes(name))
    return feclaudeCard(name);
  if (FE_CORRIN_NAMES.includes(name))
    return fecorrinCard(name);
  if (FE_AZURA_NAMES.includes(name))
    return feazuraCard(name);
  if (FE_RYOMA_NAMES.includes(name))
    return feryomaCard(name);
  if (FE_TAKUMI_NAMES.includes(name))
    return fetakumiCard(name);
  if (FE_LEO_NAMES.includes(name))
    return feleoCard(name);
  if (FE_XANDER_NAMES.includes(name))
    return fexanderCard(name);
  if (FE_TIKI_NAMES.includes(name))
    return fetikiCard(name);
  if (FE_SIGURD_NAMES.includes(name))
    return fesigurdCard(name);
  if (FE_SELIPH_NAMES.includes(name))
    return feseliphCard(name);
  if (FE_LEIF_NAMES.includes(name))
    return feleifCard(name);
  if (FE_MICAIAH_NAMES.includes(name))
    return femicaiahCard(name);
  if (FE_BLACKKNIGHT_NAMES.includes(name))
    return feblackknightCard(name);
  if (FE_GHARNEF_NAMES.includes(name))
    return fegharnefCard(name);
  if (FE_ZEPHIEL_NAMES.includes(name))
    return fezephielCard(name);
  if (FE_VERONICA_NAMES.includes(name))
    return feveronicaCard(name);
  if (FE_ALFONSE_NAMES.includes(name))
    return fealfonseCard(name);
  if (FE_SHARENA_NAMES.includes(name))
    return fesharenaCard(name);
  if (FE_ANNA_NAMES.includes(name))
    return feannaCard(name);
  if (TH_REIMU_NAMES.includes(name))
    return threimuCard(name);
  if (TH_MARISA_NAMES.includes(name))
    return thmarisaCard(name);
  if (TH_SAKUYA_NAMES.includes(name))
    return thsakuyaCard(name);
  if (TH_REMILIA_NAMES.includes(name))
    return thremiliaCard(name);
  if (TH_FLANDRE_NAMES.includes(name))
    return thflandreCard(name);
  if (TH_PATCHOULI_NAMES.includes(name))
    return thpatchouliCard(name);
  if (TH_YOUMU_NAMES.includes(name))
    return thyoumuCard(name);
  if (TH_YUYUKO_NAMES.includes(name))
    return thyuyukoCard(name);
  if (TH_YUKARI_NAMES.includes(name))
    return thyukariCard(name);
  if (TH_RAN_NAMES.includes(name))
    return thranCard(name);
  if (TH_CHEN_NAMES.includes(name))
    return thchenCard(name);
  if (TH_ALICE_NAMES.includes(name))
    return thaliceCard(name);
  if (TH_CIRNO_NAMES.includes(name))
    return thcirnoCard(name);
  if (TH_MEILING_NAMES.includes(name))
    return thmeilingCard(name);
  if (TH_KOAKUMA_NAMES.includes(name))
    return thkoakumaCard(name);
  if (TH_SUIKA_NAMES.includes(name))
    return thsuikaCard(name);
  if (TH_REISEN_NAMES.includes(name))
    return threisenCard(name);
  if (TH_EIRIN_NAMES.includes(name))
    return theirinCard(name);
  if (TH_KAGUYA_NAMES.includes(name))
    return thkaguyaCard(name);
  if (TH_MOKOU_NAMES.includes(name))
    return thmokouCard(name);
  if (TH_AYA_NAMES.includes(name))
    return thayaCard(name);
  if (TH_SANAE_NAMES.includes(name))
    return thsanaeCard(name);
  if (TH_KANAKO_NAMES.includes(name))
    return thkanakoCard(name);
  if (TH_SUWAKO_NAMES.includes(name))
    return thsuwakoCard(name);
  if (TH_IKU_NAMES.includes(name))
    return thikuCard(name);
  if (TH_TENSHI_NAMES.includes(name))
    return thtenshiCard(name);
  if (TH_KOISHI_NAMES.includes(name))
    return thkoishiCard(name);
  if (TH_SATORI_NAMES.includes(name))
    return thsatoriCard(name);
  if (TH_ORIN_NAMES.includes(name))
    return thorinCard(name);
  if (TH_UTSUHO_NAMES.includes(name))
    return thutsuhoCard(name);
  if (TH_NUE_NAMES.includes(name))
    return thnueCard(name);
  if (TH_MAMIZOU_NAMES.includes(name))
    return thmamizouCard(name);
  if (TH_SEIJA_NAMES.includes(name))
    return thseijaCard(name);
  if (TH_JUNKO_NAMES.includes(name))
    return thjunkoCard(name);
  if (TH_HECATIA_NAMES.includes(name))
    return thhecatiaCard(name);
  if (TH_DOREMY_NAMES.includes(name))
    return thdoremyCard(name);
  if (TH_SUMIREKO_NAMES.includes(name))
    return thsumirekoCard(name);
  if (TH_OKINA_NAMES.includes(name))
    return thokinaCard(name);
  if (TH_KEIKI_NAMES.includes(name))
    return thkeikiCard(name);
  if (TH_MOMOYO_NAMES.includes(name))
    return thmomoyoCard(name);
  return null;
}
export var PX_JESSIE_NAMES = ["ジェシー", "Jessie"];
export function pxjessieCard(name) {
  return extraFixedCard(name, { epithet: "カウガールの人形", classId: "ranger", elementId: "wind", subElementId: "lovely", hp: 162, atk: 28, spd: 30, form: "humanoid", species: "pxjessie", skin: "#ffe0d0", hair: "#c03a2a", primary: "#f2f2f2", secondary: "#d92b3a", accent: "#f4c92f", s1: ["ジェシーのヨーデル", 90, "wind"], s2: ["投げ縄アタック", 205, "battle"], d1: "ヨーデルを広げる全体攻撃", d2: "縄で攻める遠距離攻撃" });
}
export var PX_HAMM_NAMES = ["ハム（トイストーリー）", "Hamm"];
export function pxhammCard(name) {
  return extraFixedCard(name, { epithet: "貯金箱のブタ", classId: "monster", elementId: "earth", subElementId: "faker", hp: 158, atk: 25, spd: 22, form: "beast", species: "pxhamm", skin: "#f06292", hair: "#b03a5b", primary: "#f06292", secondary: "#ffd7ec", accent: "#f4c92f", s1: ["ハムのコイン弾", 215, "earth"], s2: ["貯金の知識", 180, "faker"], d1: "コインを放つ遠距離攻撃", d2: "知識で攻める遠距離攻撃" });
}
export var PX_BOPEEP_NAMES = ["ボー・ピープ", "Bo Peep"];
export function pxbopeepCard(name) {
  return extraFixedCard(name, { epithet: "陶器の羊飼い", classId: "mage", elementId: "light", subElementId: "lovely", hp: 160, atk: 26, spd: 28, form: "humanoid", species: "pxbopeep", skin: "#ffe8e0", hair: "#f6e3c0", primary: "#f06292", secondary: "#f2f2f2", accent: "#7cc7ff", s1: ["ボーの杖撃", 220, "light"], s2: ["羊の群れ", 90, "lovely"], d1: "杖で攻める近距離攻撃", d2: "羊を広げる全体攻撃" });
}
export var PX_FORKY_NAMES = ["フォーキー", "Forky"];
export function pxforkyCard(name) {
  return extraFixedCard(name, { epithet: "手作りの先割れスプーン", classId: "monster", elementId: "faker", subElementId: "normal", hp: 146, atk: 23, spd: 26, form: "humanoid", species: "pxforky", skin: "#f2f2f2", hair: "#c9ced6", primary: "#f2f2f2", secondary: "#d92b3a", accent: "#7cc7ff", s1: ["フォーキーのゴミダイブ", 200, "faker"], s2: ["僕はおもちゃじゃない", 175, "normal"], d1: "飛び込む近距離攻撃", d2: "叫ぶ遠距離攻撃" });
}
export var PX_MRINCREDIBLE_NAMES = ["ミスター・インクレディブル", "Mr. Incredible"];
export function pxmrincredibleCard(name) {
  return extraFixedCard(name, { epithet: "怪力のヒーロー", classId: "knight", elementId: "battle", subElementId: "earth", hp: 192, atk: 34, spd: 24, form: "humanoid", species: "pxmrincredible", skin: "#f2c79b", hair: "#e8c85a", primary: "#d92b3a", secondary: "#23232e", accent: "#f4c92f", s1: ["インクレディブルの怪力パンチ", 270, "battle"], s2: ["ヒーローの突進", 225, "earth"], d1: "怪力で殴る近距離攻撃", d2: "突進する近距離攻撃" });
}
export var PX_ELASTIGIRL_NAMES = ["イラスティガール", "Elastigirl"];
export function pxelastigirlCard(name) {
  return extraFixedCard(name, { epithet: "伸縮自在のヒロイン", classId: "assassin", elementId: "battle", subElementId: "wind", hp: 170, atk: 29, spd: 30, form: "humanoid", species: "pxelastigirl", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#d92b3a", secondary: "#23232e", accent: "#f4c92f", s1: ["イラスティガールの伸びパンチ", 245, "battle"], s2: ["ゴムの鞭", 210, "wind"], d1: "伸ばして殴る遠距離攻撃", d2: "鞭で打つ近距離攻撃" });
}
export var PX_VIOLET_NAMES = ["ヴァイオレット", "Violet Parr"];
export function pxvioletCard(name) {
  return extraFixedCard(name, { epithet: "バリアの少女", classId: "mage", elementId: "faker", subElementId: "light", hp: 158, atk: 26, spd: 29, form: "humanoid", species: "pxviolet", skin: "#ffe0d0", hair: "#23232e", primary: "#23232e", secondary: "#d92b3a", accent: "#b39ddb", s1: ["ヴァイオレットのフォースフィールド", 225, "faker"], s2: ["透明化アタック", 190, "light"], d1: "バリアで攻める遠距離攻撃", d2: "消えて襲う近距離攻撃" });
}
export var PX_DASH_NAMES = ["ダッシュ", "Dash Parr"];
export function pxdashCard(name) {
  return extraFixedCard(name, { epithet: "韋駄天の少年", classId: "assassin", elementId: "wind", subElementId: "battle", hp: 156, atk: 27, spd: 36, form: "humanoid", species: "pxdash", skin: "#ffe0d0", hair: "#e8c85a", primary: "#d92b3a", secondary: "#23232e", accent: "#f4c92f", s1: ["ダッシュの超速連打", 240, "wind"], s2: ["水上ダッシュ", 200, "water"], d1: "連打する近距離攻撃", d2: "水上を駆ける近距離攻撃" });
}
export var PX_FROZONE_NAMES = ["フロゾン", "Frozone"];
export function pxfrozoneCard(name) {
  return extraFixedCard(name, { epithet: "氷のヒーロー", classId: "mage", elementId: "ice", subElementId: "wind", hp: 176, atk: 29, spd: 29, form: "humanoid", species: "pxfrozone", skin: "#8a5a3a", hair: "#23232e", primary: "#7cc7ff", secondary: "#f2f2f2", accent: "#26355e", s1: ["フロゾンの氷結弾", 245, "ice"], s2: ["アイススケート", 205, "wind"], d1: "氷を放つ遠距離攻撃", d2: "滑って攻める近距離攻撃" });
}
export var PX_BOO_NAMES = ["ブー", "Boo"];
export function pxbooCard(name) {
  return extraFixedCard(name, { epithet: "ドアの向こうの少女", classId: "mage", elementId: "lovely", subElementId: "faker", hp: 144, atk: 23, spd: 27, form: "humanoid", species: "pxboo", skin: "#ffe0d0", hair: "#23232e", primary: "#f06292", secondary: "#f2f2f2", accent: "#ffd7ec", s1: ["ブーの笑い声", 205, "lovely"], s2: ["キティコール", 175, "faker"], d1: "笑いを放つ遠距離攻撃", d2: "呼ぶ遠距離攻撃" });
}
export var PX_RANDALL_NAMES = ["ランドール", "Randall Boggs"];
export function pxrandallCard(name) {
  return extraFixedCard(name, { epithet: "カメレオンの怪物", classId: "assassin", elementId: "faker", subElementId: "dark", hp: 168, atk: 28, spd: 31, form: "serpent", species: "pxrandall", skin: "#b39ddb", hair: "#5a2a6e", primary: "#b39ddb", secondary: "#23232e", accent: "#d92b3a", s1: ["ランドールの透明化撃", 240, "faker"], s2: ["脅かしアタック", 205, "horror"], d1: "消えて襲う近距離攻撃", d2: "脅かす近距離攻撃" });
}
export var PX_NEMO_NAMES = ["ニモ", "Nemo"];
export function pxnemoCard(name) {
  return extraFixedCard(name, { epithet: "小さなカクレクマノミ", classId: "monster", elementId: "water", subElementId: "lovely", hp: 142, atk: 23, spd: 30, form: "fish", species: "pxnemo", skin: "#e8862a", hair: "#c05a1a", primary: "#e8862a", secondary: "#f2f2f2", accent: "#23232e", s1: ["ニモの小さなヒレ撃", 200, "water"], s2: ["幸運のヒレ", 175, "lovely"], d1: "ヒレで攻める近距離攻撃", d2: "幸運を放つ遠距離攻撃" });
}
export var PX_DORY_NAMES = ["ドリー", "Dory"];
export function pxdoryCard(name) {
  return extraFixedCard(name, { epithet: "忘れん坊のナンヨウハギ", classId: "monster", elementId: "water", subElementId: "faker", hp: 150, atk: 24, spd: 29, form: "fish", species: "pxdory", skin: "#2a4d9b", hair: "#1a2a4a", primary: "#2a4d9b", secondary: "#f4c92f", accent: "#7cc7ff", s1: ["ドリーのクジラ語", 210, "water"], s2: ["泳ぎ続ける", 180, "wind"], d1: "クジラ語を放つ遠距離攻撃", d2: "泳ぎ続ける近距離攻撃" });
}
export var PX_MARLIN_NAMES = ["マーリン", "Marlin"];
export function pxmarlinCard(name) {
  return extraFixedCard(name, { epithet: "心配性の父親", classId: "monster", elementId: "water", subElementId: "battle", hp: 152, atk: 25, spd: 28, form: "fish", species: "pxmarlin", skin: "#e8862a", hair: "#c05a1a", primary: "#e8862a", secondary: "#f2f2f2", accent: "#23232e", s1: ["マーリンの父の愛撃", 215, "water"], s2: ["海流ライド", 185, "wind"], d1: "愛で攻める近距離攻撃", d2: "海流に乗る近距離攻撃" });
}
export var PX_MCQUEEN_NAMES = ["ライトニング・マックィーン", "マックィーン", "Lightning McQueen"];
export function pxmcqueenCard(name) {
  return extraFixedCard(name, { epithet: "伝説のレーサー", classId: "monster", elementId: "thunder", subElementId: "battle", hp: 180, atk: 31, spd: 36, form: "golem", species: "pxmcqueen", skin: "#d92b3a", hair: "#8a1a1a", primary: "#d92b3a", secondary: "#f4c92f", accent: "#f2f2f2", s1: ["マックィーンのカチャウ", 260, "thunder"], s2: ["ドリフトアタック", 220, "battle"], d1: "加速して突っ込む近距離攻撃", d2: "ドリフトで攻める近距離攻撃" });
}
export var PX_MATER_NAMES = ["メーター", "Mater"];
export function pxmaterCard(name) {
  return extraFixedCard(name, { epithet: "レッカー車の親友", classId: "monster", elementId: "earth", subElementId: "battle", hp: 176, atk: 28, spd: 26, form: "golem", species: "pxmater", skin: "#8a6a3a", hair: "#5d4037", primary: "#8a6a3a", secondary: "#3a3f4a", accent: "#f4c92f", s1: ["メーターのバック走行", 235, "earth"], s2: ["フックアタック", 200, "battle"], d1: "後退して攻める近距離攻撃", d2: "フックで引く遠距離攻撃" });
}
export var PX_DOC_NAMES = ["ドック・ハドソン", "Doc Hudson"];
export function pxdocCard(name) {
  return extraFixedCard(name, { epithet: "伝説のハドソンホーネット", classId: "monster", elementId: "battle", subElementId: "faker", hp: 178, atk: 29, spd: 27, form: "golem", species: "pxdoc", skin: "#26355e", hair: "#1a2a4a", primary: "#26355e", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["ドックのダート走法", 245, "battle"], s2: ["老練の指導", 195, "faker"], d1: "ダートを駆ける近距離攻撃", d2: "指導する遠距離攻撃" });
}
export var PX_CARL_NAMES = ["カール・フレドリクセン", "カール", "Carl Fredricksen"];
export function pxcarlCard(name) {
  return extraFixedCard(name, { epithet: "空飛ぶ家の老人", classId: "mage", elementId: "wind", subElementId: "normal", hp: 162, atk: 25, spd: 22, form: "humanoid", species: "pxcarl", skin: "#e8c8a0", hair: "#c9ced6", primary: "#5d4037", secondary: "#23232e", accent: "#7cc7ff", s1: ["カールの風船ハウス", 220, "wind"], s2: ["杖アタック", 180, "normal"], d1: "風船で浮かぶ遠距離攻撃", d2: "杖で殴る近距離攻撃" });
}
export var PX_RUSSELL_NAMES = ["ラッセル", "Russell"];
export function pxrussellCard(name) {
  return extraFixedCard(name, { epithet: "自然探検隊の少年", classId: "ranger", elementId: "earth", subElementId: "lovely", hp: 154, atk: 25, spd: 28, form: "humanoid", species: "pxrussell", skin: "#f2c79b", hair: "#23232e", primary: "#e8c85a", secondary: "#8a5a3a", accent: "#d92b3a", s1: ["ラッセルの探検アタック", 215, "earth"], s2: ["バッジコレクション", 180, "lovely"], d1: "探検して攻める近距離攻撃", d2: "バッジを放つ遠距離攻撃" });
}
export var PX_DUG_NAMES = ["ダグ", "Dug"];
export function pxdugCard(name) {
  return extraFixedCard(name, { epithet: "話す犬", classId: "monster", elementId: "lovely", subElementId: "earth", hp: 158, atk: 26, spd: 28, form: "beast", species: "pxdug", skin: "#e8c85a", hair: "#c9a227", primary: "#e8c85a", secondary: "#f2f2f2", accent: "#d92b3a", s1: ["ダグのリスアタック", 220, "lovely"], s2: ["首輪の翻訳", 185, "faker"], d1: "リスを追う近距離攻撃", d2: "翻訳で惑わす遠距離攻撃" });
}
export var PX_MIGUEL_NAMES = ["ミゲル", "Miguel Rivera"];
export function pxmiguelCard(name) {
  return extraFixedCard(name, { epithet: "音楽を愛する少年", classId: "mage", elementId: "light", subElementId: "lovely", hp: 158, atk: 26, spd: 28, form: "humanoid", species: "pxmiguel", skin: "#f2c79b", hair: "#23232e", primary: "#d92b3a", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["ミゲルのギター", 230, "light"], s2: ["リメンバー・ミー", 195, "lovely"], d1: "ギターを奏でる遠距離攻撃", d2: "歌を放つ遠距離攻撃" });
}
export var PX_HECTOR_NAMES = ["ヘクター", "Hector Rivera"];
export function pxhectorCard(name) {
  return extraFixedCard(name, { epithet: "死者の国の案内人", classId: "mage", elementId: "horror", subElementId: "faker", hp: 168, atk: 27, spd: 27, form: "humanoid", species: "pxhector", skin: "#e8e4da", hair: "#23232e", primary: "#f2f2f2", secondary: "#5a2a6e", accent: "#f4c92f", s1: ["ヘクターの骸骨ギター", 230, "horror"], s2: ["トリックスター", 195, "faker"], d1: "ギターを奏でる遠距離攻撃", d2: "騙して惑わす遠距離攻撃" });
}
export var PX_DANTE_NAMES = ["ダンテ", "Dante"];
export function pxdanteCard(name) {
  return extraFixedCard(name, { epithet: "ミゲルの相棒犬", classId: "monster", elementId: "horror", subElementId: "lovely", hp: 154, atk: 25, spd: 29, form: "beast", species: "pxdante", skin: "#3a3f4a", hair: "#23232e", primary: "#3a3f4a", secondary: "#f2f2f2", accent: "#f06292", s1: ["ダンテの舌アタック", 210, "horror"], s2: ["精霊ガイド", 180, "light"], d1: "舌で攻める近距離攻撃", d2: "導く遠距離攻撃" });
}
export var PX_LINGUINI_NAMES = ["リングイニ", "Linguini"];
export function pxlinguiniCard(name) {
  return extraFixedCard(name, { epithet: "見習いシェフ", classId: "knight", elementId: "normal", subElementId: "lovely", hp: 170, atk: 26, spd: 27, form: "humanoid", species: "pxlinguini", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#f2f2f2", secondary: "#26355e", accent: "#d92b3a", s1: ["リングイニのフライパン", 220, "normal"], s2: ["レミーの操縦", 195, "lovely"], d1: "フライパンで殴る近距離攻撃", d2: "操縦される近距離攻撃" });
}
export var PX_JOY_NAMES = ["ジョイ", "Joy"];
export function pxjoyCard(name) {
  return extraFixedCard(name, { epithet: "ヨロコビの感情", classId: "mage", elementId: "light", subElementId: "lovely", hp: 162, atk: 27, spd: 29, form: "humanoid", species: "pxjoy", skin: "#ffe9a8", hair: "#f4c92f", primary: "#7cc7ff", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["ジョイの輝き", 235, "light"], s2: ["コアメモリー", 195, "lovely"], d1: "輝きを放つ遠距離攻撃", d2: "思い出を放つ遠距離攻撃" });
}
export var PX_SADNESS_NAMES = ["カナシミ", "Sadness"];
export function pxsadnessCard(name) {
  return extraFixedCard(name, { epithet: "カナシミの感情", classId: "mage", elementId: "water", subElementId: "dark", hp: 154, atk: 25, spd: 24, form: "humanoid", species: "pxsadness", skin: "#7cc7ff", hair: "#2a4d9b", primary: "#26355e", secondary: "#f2f2f2", accent: "#b39ddb", s1: ["カナシミの涙", 215, "water"], s2: ["共感の涙", 185, "dark"], d1: "涙を放つ遠距離攻撃", d2: "共感する遠距離攻撃" });
}
export var PX_ANGER_NAMES = ["イカリ", "Anger"];
export function pxangerCard(name) {
  return extraFixedCard(name, { epithet: "イカリの感情", classId: "mage", elementId: "flame", subElementId: "fire", hp: 156, atk: 28, spd: 26, form: "humanoid", species: "pxanger", skin: "#d92b3a", hair: "#8a1a1a", primary: "#f2f2f2", secondary: "#23232e", accent: "#f4532a", s1: ["イカリの頭頂炎", 240, "flame"], s2: ["怒りの叫び", 95, "fire"], d1: "炎を放つ遠距離攻撃", d2: "叫びを広げる全体攻撃" });
}
export var PX_LUCA_NAMES = ["ルカ（あの夏のルカ）", "ルカ", "Luca Paguro"];
export function pxlucaCard(name) {
  return extraFixedCard(name, { epithet: "海の怪物の少年", classId: "monster", elementId: "water", subElementId: "wind", hp: 156, atk: 26, spd: 29, form: "humanoid", species: "pxluca", skin: "#ffe0d0", hair: "#2e7d5b", primary: "#7cc7ff", secondary: "#f2f2f2", accent: "#2e7d5b", s1: ["ルカのベスパ夢", 220, "water"], s2: ["海の泳ぎ", 190, "wind"], d1: "夢を放つ遠距離攻撃", d2: "泳いで攻める近距離攻撃" });
}
export var PX_ALBERTO_NAMES = ["アルベルト", "Alberto Scorfano"];
export function pxalbertoCard(name) {
  return extraFixedCard(name, { epithet: "ルカの兄貴分", classId: "monster", elementId: "water", subElementId: "battle", hp: 162, atk: 27, spd: 29, form: "humanoid", species: "pxalberto", skin: "#f2c79b", hair: "#5d4037", primary: "#2e7d5b", secondary: "#f2f2f2", accent: "#e8862a", s1: ["アルベルトの大胆アタック", 230, "water"], s2: ["シレンツィオ・ブルーノ", 195, "battle"], d1: "大胆に攻める近距離攻撃", d2: "叫ぶ遠距離攻撃" });
}
export var PX_MEILIN_NAMES = ["メイリン・リー", "メイ", "Meilin Lee"];
export function pxmeilinCard(name) {
  return extraFixedCard(name, { epithet: "レッサーパンダの少女", classId: "monster", elementId: "lovely", subElementId: "fire", hp: 160, atk: 27, spd: 29, form: "humanoid", species: "pxmeilin", skin: "#ffe0d0", hair: "#23232e", primary: "#d92b3a", secondary: "#f2f2f2", accent: "#f06292", s1: ["メイのパンダ変身", 240, "lovely"], s2: ["感情の爆発", 100, "fire"], d1: "変身して攻める近距離攻撃", d2: "感情を広げる全体攻撃" });
}
export var PX_IAN_NAMES = ["イアン・ライトフット", "Ian Lightfoot"];
export function pxianCard(name) {
  return extraFixedCard(name, { epithet: "魔法使いの弟", classId: "mage", elementId: "light", subElementId: "faker", hp: 164, atk: 26, spd: 28, form: "humanoid", species: "pxian", skin: "#ffe0d0", hair: "#8a5a3a", primary: "#26355e", secondary: "#f2f2f2", accent: "#7cc7ff", s1: ["イアンの魔法杖", 230, "light"], s2: ["ボルトゥス", 200, "thunder"], d1: "杖で放つ遠距離攻撃", d2: "雷を放つ遠距離攻撃" });
}
export var PX_BARLEY_NAMES = ["バーリー・ライトフット", "Barley Lightfoot"];
export function pxbarleyCard(name) {
  return extraFixedCard(name, { epithet: "冒険好きの兄", classId: "knight", elementId: "battle", subElementId: "earth", hp: 176, atk: 29, spd: 27, form: "humanoid", species: "pxbarley", skin: "#ffe0d0", hair: "#26355e", primary: "#5a2a6e", secondary: "#23232e", accent: "#f4c92f", s1: ["バーリーのクエスト知識", 225, "battle"], s2: ["バンの突撃", 205, "earth"], d1: "知識で攻める遠距離攻撃", d2: "突撃する近距離攻撃" });
}
export var PX_ARLO_NAMES = ["アーロ", "Arlo"];
export function pxarloCard(name) {
  return extraFixedCard(name, { epithet: "臆病な恐竜", classId: "monster", elementId: "earth", subElementId: "lovely", hp: 166, atk: 26, spd: 27, form: "beast", species: "pxarlo", skin: "#7fd8b8", hair: "#2e7d5b", primary: "#7fd8b8", secondary: "#f2f2f2", accent: "#e8862a", s1: ["アーロの勇気タックル", 220, "earth"], s2: ["スポットの友情", 185, "lovely"], d1: "勇気を出して突っ込む近距離攻撃", d2: "友情を放つ遠距離攻撃" });
}
export var PX_MERIDA_NAMES = ["メリダ", "Merida"];
export function pxmeridaCard(name) {
  return extraFixedCard(name, { epithet: "弓の王女", classId: "ranger", elementId: "wind", subElementId: "battle", hp: 166, atk: 29, spd: 30, form: "humanoid", species: "pxmerida", skin: "#ffe0d0", hair: "#e8862a", primary: "#2a6e5a", secondary: "#f2f2f2", accent: "#f4c92f", s1: ["メリダの弓矢", 250, "wind"], s2: ["運命の炎", 205, "flame"], d1: "弓で撃つ遠距離攻撃", d2: "炎を放つ遠距離攻撃" });
}
for (const list of [PX_JESSIE_NAMES, PX_HAMM_NAMES, PX_BOPEEP_NAMES, PX_FORKY_NAMES, PX_MRINCREDIBLE_NAMES, PX_ELASTIGIRL_NAMES, PX_VIOLET_NAMES, PX_DASH_NAMES, PX_FROZONE_NAMES, PX_BOO_NAMES, PX_RANDALL_NAMES, PX_NEMO_NAMES, PX_DORY_NAMES, PX_MARLIN_NAMES, PX_MCQUEEN_NAMES, PX_MATER_NAMES, PX_DOC_NAMES, PX_CARL_NAMES, PX_RUSSELL_NAMES, PX_DUG_NAMES, PX_MIGUEL_NAMES, PX_HECTOR_NAMES, PX_DANTE_NAMES, PX_LINGUINI_NAMES, PX_JOY_NAMES, PX_SADNESS_NAMES, PX_ANGER_NAMES, PX_LUCA_NAMES, PX_ALBERTO_NAMES, PX_MEILIN_NAMES, PX_IAN_NAMES, PX_BARLEY_NAMES, PX_ARLO_NAMES, PX_MERIDA_NAMES]) {
  const canonical = list[0];
  if (!canonical)
    continue;
  for (const alias of list)
    ALIAS_CANONICAL[alias] = canonical;
}
export function generateNewBatch3Card(name) {
  if (PX_JESSIE_NAMES.includes(name))
    return pxjessieCard(name);
  if (PX_HAMM_NAMES.includes(name))
    return pxhammCard(name);
  if (PX_BOPEEP_NAMES.includes(name))
    return pxbopeepCard(name);
  if (PX_FORKY_NAMES.includes(name))
    return pxforkyCard(name);
  if (PX_MRINCREDIBLE_NAMES.includes(name))
    return pxmrincredibleCard(name);
  if (PX_ELASTIGIRL_NAMES.includes(name))
    return pxelastigirlCard(name);
  if (PX_VIOLET_NAMES.includes(name))
    return pxvioletCard(name);
  if (PX_DASH_NAMES.includes(name))
    return pxdashCard(name);
  if (PX_FROZONE_NAMES.includes(name))
    return pxfrozoneCard(name);
  if (PX_BOO_NAMES.includes(name))
    return pxbooCard(name);
  if (PX_RANDALL_NAMES.includes(name))
    return pxrandallCard(name);
  if (PX_NEMO_NAMES.includes(name))
    return pxnemoCard(name);
  if (PX_DORY_NAMES.includes(name))
    return pxdoryCard(name);
  if (PX_MARLIN_NAMES.includes(name))
    return pxmarlinCard(name);
  if (PX_MCQUEEN_NAMES.includes(name))
    return pxmcqueenCard(name);
  if (PX_MATER_NAMES.includes(name))
    return pxmaterCard(name);
  if (PX_DOC_NAMES.includes(name))
    return pxdocCard(name);
  if (PX_CARL_NAMES.includes(name))
    return pxcarlCard(name);
  if (PX_RUSSELL_NAMES.includes(name))
    return pxrussellCard(name);
  if (PX_DUG_NAMES.includes(name))
    return pxdugCard(name);
  if (PX_MIGUEL_NAMES.includes(name))
    return pxmiguelCard(name);
  if (PX_HECTOR_NAMES.includes(name))
    return pxhectorCard(name);
  if (PX_DANTE_NAMES.includes(name))
    return pxdanteCard(name);
  if (PX_LINGUINI_NAMES.includes(name))
    return pxlinguiniCard(name);
  if (PX_JOY_NAMES.includes(name))
    return pxjoyCard(name);
  if (PX_SADNESS_NAMES.includes(name))
    return pxsadnessCard(name);
  if (PX_ANGER_NAMES.includes(name))
    return pxangerCard(name);
  if (PX_LUCA_NAMES.includes(name))
    return pxlucaCard(name);
  if (PX_ALBERTO_NAMES.includes(name))
    return pxalbertoCard(name);
  if (PX_MEILIN_NAMES.includes(name))
    return pxmeilinCard(name);
  if (PX_IAN_NAMES.includes(name))
    return pxianCard(name);
  if (PX_BARLEY_NAMES.includes(name))
    return pxbarleyCard(name);
  if (PX_ARLO_NAMES.includes(name))
    return pxarloCard(name);
  if (PX_MERIDA_NAMES.includes(name))
    return pxmeridaCard(name);
  return null;
}
for (const list of [NATSU_NAMES, LUCY_FT_NAMES, HAPPY_NAMES, GRAY_NAMES, ERZA_NAMES, WENDY_NAMES, CHARLE_NAMES, GAJEEL_NAMES, LILY_NAMES, JUVIA_NAMES, LAXUS_NAMES, MIRAJANE_NAMES, ELFMAN_NAMES, LISANNA_NAMES, CANA_NAMES, MAKAROV_NAMES, GILDARTS_NAMES, LEVY_NAMES, LOKE_NAMES, AQUARIUS_NAMES, VIRGO_NAMES, TAURUS_NAMES, JELLAL_NAMES, MYSTOGAN_NAMES, ULTEAR_NAMES, MEREDY_NAMES, LYON_NAMES, CHERIA_NAMES, STING_NAMES, ROGUE_NAMES, MINERVA_FT_NAMES, YUKINO_NAMES, LECTOR_NAMES, FROSCH_NAMES, ZEREF_NAMES, MAVIS_NAMES, ACNOLOGIA_NAMES, IGNEEL_NAMES, GRANDEENEY_NAMES, METALLICANA_NAMES, HADES_FT_NAMES, UL_NAMES, COBRA_NAMES, SORANO_NAMES, MIDNIGHT_NAMES, IRENE_NAMES, AUGUST_NAMES, LARCADE_NAMES, BRANDISH_NAMES, DIMARIA_NAMES, GODSERENA_NAMES, INVEL_NAMES, AZEAL_NAMES, MARDE_NAMES, KYOKA_NAMES, SILVER_NAMES, JACKAL_NAMES, ICHIYA_NAMES, PORLYUSICA_NAMES, KRIS_NAMES, SUSIE_NAMES, RALSEI_NAMES, NOELLE_DR_NAMES, BERDLY_NAMES, LANCER_NAMES, KINGDR_NAMES, QUEENDR_NAMES, JEVIL_NAMES, SEAM_NAMES, ROUXLS_NAMES, SPAMTON_NAMES, TENNA_NAMES, GERSON_NAMES, RUDY_NAMES, DESS_NAMES, CAROL_NAMES, TORIELDR_NAMES, SANSDR_NAMES, PAPYDR_NAMES, UNDYDR_NAMES, ALPHYSDR_NAMES, ASGOREDR_NAMES, TEMMIE_NAMES, TASQUE_NAMES, SWATCH_NAMES, RUDINN_NAMES, HATHY_NAMES, JIGSAW_NAMES, LANINO_NAMES, ELNINA_NAMES, KNIGHTDR_NAMES]) {
  const canonical = list[0];
  if (!canonical)
    continue;
  for (const alias of list)
    ALIAS_CANONICAL[alias] = canonical;
}
