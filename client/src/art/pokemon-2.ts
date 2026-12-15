// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import ledianArt from "../assets/ledian-art.webp";
import spinarakArt from "../assets/spinarak-art.webp";
import ariadosArt from "../assets/ariados-art.webp";
import crobatArt from "../assets/crobat-art.webp";
import chinchouArt from "../assets/chinchou-art.webp";
import lanturnArt from "../assets/lanturn-art.webp";
import pichuArt from "../assets/pichu-art.webp";
import cleffaArt from "../assets/cleffa-art.webp";
import igglybuffArt from "../assets/igglybuff-art.webp";
import togepiArt from "../assets/togepi-art.webp";
import togeticArt from "../assets/togetic-art.webp";
import togekissArt from "../assets/togekiss-art.webp";
import natuArt from "../assets/natu-art.webp";
import xatuArt from "../assets/xatu-art.webp";
import mareepArt from "../assets/mareep-art.webp";
import flaaffyArt from "../assets/flaaffy-art.webp";
import ampharosArt from "../assets/ampharos-art.webp";
import bellossomArt from "../assets/bellossom-art.webp";
import marillArt from "../assets/marill-art.webp";
import azumarillArt from "../assets/azumarill-art.webp";
import sudowoodoArt from "../assets/sudowoodo-art.webp";
import politoedArt from "../assets/politoed-art.webp";
import hoppipArt from "../assets/hoppip-art.webp";
import skiploomArt from "../assets/skiploom-art.webp";
import jumpluffArt from "../assets/jumpluff-art.webp";
import aipomArt from "../assets/aipom-art.webp";
import ambipomArt from "../assets/ambipom-art.webp";
import sunkernArt from "../assets/sunkern-art.webp";
import sunfloraArt from "../assets/sunflora-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  ledian: { src: ledianArt, objectPosition: "50% 50%" },
  spinarak: { src: spinarakArt, objectPosition: "50% 50%" },
  ariados: { src: ariadosArt, objectPosition: "50% 50%" },
  crobat: { src: crobatArt, objectPosition: "50% 50%" },
  chinchou: { src: chinchouArt, objectPosition: "50% 50%" },
  lanturn: { src: lanturnArt, objectPosition: "50% 50%" },
  pichu: { src: pichuArt, objectPosition: "50% 50%" },
  cleffa: { src: cleffaArt, objectPosition: "50% 50%" },
  igglybuff: { src: igglybuffArt, objectPosition: "50% 50%" },
  togepi: { src: togepiArt, objectPosition: "50% 50%" },
  togetic: { src: togeticArt, objectPosition: "50% 50%" },
  togekiss: { src: togekissArt, objectPosition: "50% 50%" },
  natu: { src: natuArt, objectPosition: "50% 50%" },
  xatu: { src: xatuArt, objectPosition: "50% 50%" },
  mareep: { src: mareepArt, objectPosition: "50% 50%" },
  flaaffy: { src: flaaffyArt, objectPosition: "50% 50%" },
  ampharos: { src: ampharosArt, objectPosition: "50% 50%" },
  bellossom: { src: bellossomArt, objectPosition: "50% 50%" },
  marill: { src: marillArt, objectPosition: "50% 50%" },
  azumarill: { src: azumarillArt, objectPosition: "50% 50%" },
  sudowoodo: { src: sudowoodoArt, objectPosition: "50% 50%" },
  politoed: { src: politoedArt, objectPosition: "50% 50%" },
  hoppip: { src: hoppipArt, objectPosition: "50% 50%" },
  skiploom: { src: skiploomArt, objectPosition: "50% 50%" },
  jumpluff: { src: jumpluffArt, objectPosition: "50% 50%" },
  aipom: { src: aipomArt, objectPosition: "50% 50%" },
  ambipom: { src: ambipomArt, objectPosition: "50% 50%" },
  sunkern: { src: sunkernArt, objectPosition: "50% 50%" },
  sunflora: { src: sunfloraArt, objectPosition: "50% 50%" },
};
