// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import pansageArt from "../assets/pansage-art.webp";
import simisageArt from "../assets/simisage-art.webp";
import pansearArt from "../assets/pansear-art.webp";
import simisearArt from "../assets/simisear-art.webp";
import panpourArt from "../assets/panpour-art.webp";
import simipourArt from "../assets/simipour-art.webp";
import munnaArt from "../assets/munna-art.webp";
import musharnaArt from "../assets/musharna-art.webp";
import pidoveArt from "../assets/pidove-art.webp";
import drilburArt from "../assets/drilbur-art.webp";
import excadrillArt from "../assets/excadrill-art.webp";
import audinoArt from "../assets/audino-art.webp";
import timburrArt from "../assets/timburr-art.webp";
import gurdurrArt from "../assets/gurdurr-art.webp";
import conkeldurrArt from "../assets/conkeldurr-art.webp";
import tympoleArt from "../assets/tympole-art.webp";
import herdierArt from "../assets/herdier-art.webp";
import stoutlandArt from "../assets/stoutland-art.webp";
import purrloinArt from "../assets/purrloin-art.webp";
import liepardArt from "../assets/liepard-art.webp";
import tranquillArt from "../assets/tranquill-art.webp";
import unfezantArt from "../assets/unfezant-art.webp";
import blitzleArt from "../assets/blitzle-art.webp";
import zebstrikaArt from "../assets/zebstrika-art.webp";
import roggenrolaArt from "../assets/roggenrola-art.webp";
import boldoreArt from "../assets/boldore-art.webp";
import gigalithArt from "../assets/gigalith-art.webp";
import woobatArt from "../assets/woobat-art.webp";
import swoobatArt from "../assets/swoobat-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  pansage: { src: pansageArt, objectPosition: "50% 50%" },
  simisage: { src: simisageArt, objectPosition: "50% 50%" },
  pansear: { src: pansearArt, objectPosition: "50% 50%" },
  simisear: { src: simisearArt, objectPosition: "50% 50%" },
  panpour: { src: panpourArt, objectPosition: "50% 50%" },
  simipour: { src: simipourArt, objectPosition: "50% 50%" },
  munna: { src: munnaArt, objectPosition: "50% 50%" },
  musharna: { src: musharnaArt, objectPosition: "50% 50%" },
  pidove: { src: pidoveArt, objectPosition: "50% 50%" },
  drilbur: { src: drilburArt, objectPosition: "50% 50%" },
  excadrill: { src: excadrillArt, objectPosition: "50% 50%" },
  audino: { src: audinoArt, objectPosition: "50% 50%" },
  timburr: { src: timburrArt, objectPosition: "50% 50%" },
  gurdurr: { src: gurdurrArt, objectPosition: "50% 50%" },
  conkeldurr: { src: conkeldurrArt, objectPosition: "50% 50%" },
  tympole: { src: tympoleArt, objectPosition: "50% 50%" },
  herdier: { src: herdierArt, objectPosition: "50% 50%" },
  stoutland: { src: stoutlandArt, objectPosition: "50% 50%" },
  purrloin: { src: purrloinArt, objectPosition: "50% 50%" },
  liepard: { src: liepardArt, objectPosition: "50% 50%" },
  tranquill: { src: tranquillArt, objectPosition: "50% 50%" },
  unfezant: { src: unfezantArt, objectPosition: "50% 50%" },
  blitzle: { src: blitzleArt, objectPosition: "50% 50%" },
  zebstrika: { src: zebstrikaArt, objectPosition: "50% 50%" },
  roggenrola: { src: roggenrolaArt, objectPosition: "50% 50%" },
  boldore: { src: boldoreArt, objectPosition: "50% 50%" },
  gigalith: { src: gigalithArt, objectPosition: "50% 50%" },
  woobat: { src: woobatArt, objectPosition: "50% 50%" },
  swoobat: { src: swoobatArt, objectPosition: "50% 50%" },
};
