// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import steelixArt from "../assets/steelix-art.webp";
import rapidashArt from "../assets/rapidash-art.webp";
import gponytaArt from "../assets/gponyta-art.webp";
import grapidashArt from "../assets/grapidash-art.webp";
import slowpokeArt from "../assets/slowpoke-art.webp";
import gslowpokeArt from "../assets/gslowpoke-art.webp";
import slowbroArt from "../assets/slowbro-art.webp";
import gslowbroArt from "../assets/gslowbro-art.webp";
import magnemiteArt from "../assets/magnemite-art.webp";
import magnetonArt from "../assets/magneton-art.webp";
import farfetchdArt from "../assets/farfetchd-art.webp";
import gfarfetchdArt from "../assets/gfarfetchd-art.webp";
import doduoArt from "../assets/doduo-art.webp";
import dodrioArt from "../assets/dodrio-art.webp";
import seelArt from "../assets/seel-art.webp";
import dewgongArt from "../assets/dewgong-art.webp";
import grimerArt from "../assets/grimer-art.webp";
import agrimerArt from "../assets/agrimer-art.webp";
import mukArt from "../assets/muk-art.webp";
import amukArt from "../assets/amuk-art.webp";
import shellderArt from "../assets/shellder-art.webp";
import cloysterArt from "../assets/cloyster-art.webp";
import gastlyArt from "../assets/gastly-art.webp";
import haunterArt from "../assets/haunter-art.webp";
import gengarArt from "../assets/gengar-art.webp";
import gengarGigantamaxArt from "../assets/gengar-gigantamax-art.webp";
import onixArt from "../assets/onix-art.webp";
import drowzeeArt from "../assets/drowzee-art.webp";
import hypnoArt from "../assets/hypno-art.webp";
import krabbyArt from "../assets/krabby-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  steelix: { src: steelixArt, objectPosition: "50% 50%" },
  rapidash: { src: rapidashArt, objectPosition: "50% 50%" },
  gponyta: { src: gponytaArt, objectPosition: "50% 50%" },
  grapidash: { src: grapidashArt, objectPosition: "50% 50%" },
  slowpoke: { src: slowpokeArt, objectPosition: "50% 50%" },
  gslowpoke: { src: gslowpokeArt, objectPosition: "50% 50%" },
  slowbro: { src: slowbroArt, objectPosition: "50% 50%" },
  gslowbro: { src: gslowbroArt, objectPosition: "50% 50%" },
  magnemite: { src: magnemiteArt, objectPosition: "50% 50%" },
  magneton: { src: magnetonArt, objectPosition: "50% 50%" },
  farfetchd: { src: farfetchdArt, objectPosition: "50% 50%" },
  gfarfetchd: { src: gfarfetchdArt, objectPosition: "50% 50%" },
  doduo: { src: doduoArt, objectPosition: "50% 50%" },
  dodrio: { src: dodrioArt, objectPosition: "50% 50%" },
  seel: { src: seelArt, objectPosition: "50% 50%" },
  dewgong: { src: dewgongArt, objectPosition: "50% 50%" },
  grimer: { src: grimerArt, objectPosition: "50% 50%" },
  agrimer: { src: agrimerArt, objectPosition: "50% 50%" },
  muk: { src: mukArt, objectPosition: "50% 50%" },
  amuk: { src: amukArt, objectPosition: "50% 50%" },
  shellder: { src: shellderArt, objectPosition: "50% 50%" },
  cloyster: { src: cloysterArt, objectPosition: "50% 50%" },
  gastly: { src: gastlyArt, objectPosition: "50% 50%" },
  haunter: { src: haunterArt, objectPosition: "50% 50%" },
  gengar: { src: gengarArt, objectPosition: "50% 50%" },
  "gengar-gigantamax": { src: gengarGigantamaxArt, objectPosition: "50% 50%" },
  onix: { src: onixArt, objectPosition: "50% 50%" },
  drowzee: { src: drowzeeArt, objectPosition: "50% 50%" },
  hypno: { src: hypnoArt, objectPosition: "50% 50%" },
  krabby: { src: krabbyArt, objectPosition: "50% 50%" },
};
