// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import rotomArt from "../assets/rotom-art.webp";
import uxieArt from "../assets/uxie-art.webp";
import mespritArt from "../assets/mesprit-art.webp";
import azelfArt from "../assets/azelf-art.webp";
import dialgaArt from "../assets/dialga-art.webp";
import palkiaArt from "../assets/palkia-art.webp";
import heatranArt from "../assets/heatran-art-v2.webp";
import regigigasArt from "../assets/regigigas-art.webp";
import giratinaArt from "../assets/giratina-art.webp";
import cresseliaArt from "../assets/cresselia-art.webp";
import phioneArt from "../assets/phione-art.webp";
import manaphyArt from "../assets/manaphy-art.webp";
import darkraiArt from "../assets/darkrai-art.webp";
import shayminArt from "../assets/shaymin-art.webp";
import arceusArt from "../assets/arceus-art.webp";
import victiniArt from "../assets/victini-art.webp";
import snivyArt from "../assets/snivy-art.webp";
import servineArt from "../assets/servine-art.webp";
import serperiorArt from "../assets/serperior-art.webp";
import tepigArt from "../assets/tepig-art.webp";
import pigniteArt from "../assets/pignite-art.webp";
import emboarArt from "../assets/emboar-art.webp";
import oshawottArt from "../assets/oshawott-art.webp";
import dewottArt from "../assets/dewott-art.webp";
import samurottArt from "../assets/samurott-art.webp";
import hsamurottArt from "../assets/hsamurott-art.webp";
import patratArt from "../assets/patrat-art.webp";
import watchogArt from "../assets/watchog-art.webp";
import lillipupArt from "../assets/lillipup-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  rotom: { src: rotomArt, objectPosition: "50% 50%" },
  uxie: { src: uxieArt, objectPosition: "50% 50%" },
  mesprit: { src: mespritArt, objectPosition: "50% 50%" },
  azelf: { src: azelfArt, objectPosition: "50% 50%" },
  dialga: { src: dialgaArt, objectPosition: "50% 50%" },
  palkia: { src: palkiaArt, objectPosition: "50% 50%" },
  heatran: { src: heatranArt, objectPosition: "50% 50%" },
  regigigas: { src: regigigasArt, objectPosition: "50% 50%" },
  giratina: { src: giratinaArt, objectPosition: "50% 50%" },
  cresselia: { src: cresseliaArt, objectPosition: "50% 50%" },
  phione: { src: phioneArt, objectPosition: "50% 50%" },
  manaphy: { src: manaphyArt, objectPosition: "50% 50%" },
  darkrai: { src: darkraiArt, objectPosition: "50% 50%" },
  shaymin: { src: shayminArt, objectPosition: "50% 50%" },
  arceus: { src: arceusArt, objectPosition: "50% 50%" },
  victini: { src: victiniArt, objectPosition: "50% 50%" },
  snivy: { src: snivyArt, objectPosition: "50% 50%" },
  servine: { src: servineArt, objectPosition: "50% 50%" },
  serperior: { src: serperiorArt, objectPosition: "50% 50%" },
  tepig: { src: tepigArt, objectPosition: "50% 50%" },
  pignite: { src: pigniteArt, objectPosition: "50% 50%" },
  emboar: { src: emboarArt, objectPosition: "50% 50%" },
  oshawott: { src: oshawottArt, objectPosition: "50% 50%" },
  dewott: { src: dewottArt, objectPosition: "50% 50%" },
  samurott: { src: samurottArt, objectPosition: "50% 50%" },
  hsamurott: { src: hsamurottArt, objectPosition: "50% 50%" },
  patrat: { src: patratArt, objectPosition: "50% 50%" },
  watchog: { src: watchogArt, objectPosition: "50% 50%" },
  lillipup: { src: lillipupArt, objectPosition: "50% 50%" },
};
