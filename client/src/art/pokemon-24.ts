// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import nidokingArt from "../assets/nidoking-art.webp";
import asandshrewArt from "../assets/asandshrew-art.webp";
import asandslashArt from "../assets/asandslash-art.webp";
import clefairyArt from "../assets/clefairy-art.webp";
import clefableArt from "../assets/clefable-art.webp";
import vulpixArt from "../assets/vulpix-art.webp";
import ninetalesArt from "../assets/ninetales-art.webp";
import avulpixArt from "../assets/avulpix-art.webp";
import aninetalesArt from "../assets/aninetales-art.webp";
import jigglypuffArt from "../assets/jigglypuff-art.webp";
import wigglytuffArt from "../assets/wigglytuff-art.webp";
import zubatArt from "../assets/zubat-art.webp";
import golbatArt from "../assets/golbat-art.webp";
import oddishArt from "../assets/oddish-art.webp";
import gloomArt from "../assets/gloom-art.webp";
import vileplumeArt from "../assets/vileplume-art.webp";
import parasArt from "../assets/paras-art.webp";
import parasectArt from "../assets/parasect-art.webp";
import venonatArt from "../assets/venonat-art.webp";
import venomothArt from "../assets/venomoth-art.webp";
import diglettArt from "../assets/diglett-art.webp";
import dugtrioArt from "../assets/dugtrio-art.webp";
import adiglettArt from "../assets/adiglett-art.webp";
import adugtrioArt from "../assets/adugtrio-art.webp";
import meowthArt from "../assets/meowth-art.webp";
import meowthGigantamaxArt from "../assets/meowth-gigantamax-art.webp";
import persianArt from "../assets/persian-art.webp";
import ameowthArt from "../assets/ameowth-art.webp";
import apersianArt from "../assets/apersian-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  nidoking: { src: nidokingArt, objectPosition: "50% 50%" },
  asandshrew: { src: asandshrewArt, objectPosition: "50% 50%" },
  asandslash: { src: asandslashArt, objectPosition: "50% 50%" },
  clefairy: { src: clefairyArt, objectPosition: "50% 50%" },
  clefable: { src: clefableArt, objectPosition: "50% 50%" },
  vulpix: { src: vulpixArt, objectPosition: "50% 50%" },
  ninetales: { src: ninetalesArt, objectPosition: "50% 50%" },
  avulpix: { src: avulpixArt, objectPosition: "50% 50%" },
  aninetales: { src: aninetalesArt, objectPosition: "50% 50%" },
  jigglypuff: { src: jigglypuffArt, objectPosition: "50% 50%" },
  wigglytuff: { src: wigglytuffArt, objectPosition: "50% 50%" },
  zubat: { src: zubatArt, objectPosition: "50% 50%" },
  golbat: { src: golbatArt, objectPosition: "50% 50%" },
  oddish: { src: oddishArt, objectPosition: "50% 50%" },
  gloom: { src: gloomArt, objectPosition: "50% 50%" },
  vileplume: { src: vileplumeArt, objectPosition: "50% 50%" },
  paras: { src: parasArt, objectPosition: "50% 50%" },
  parasect: { src: parasectArt, objectPosition: "50% 50%" },
  venonat: { src: venonatArt, objectPosition: "50% 50%" },
  venomoth: { src: venomothArt, objectPosition: "50% 50%" },
  diglett: { src: diglettArt, objectPosition: "50% 50%" },
  dugtrio: { src: dugtrioArt, objectPosition: "50% 50%" },
  adiglett: { src: adiglettArt, objectPosition: "50% 50%" },
  adugtrio: { src: adugtrioArt, objectPosition: "50% 50%" },
  meowth: { src: meowthArt, objectPosition: "50% 50%" },
  "meowth-gigantamax": { src: meowthGigantamaxArt, objectPosition: "50% 50%" },
  persian: { src: persianArt, objectPosition: "50% 50%" },
  ameowth: { src: ameowthArt, objectPosition: "50% 50%" },
  apersian: { src: apersianArt, objectPosition: "50% 50%" },
};
