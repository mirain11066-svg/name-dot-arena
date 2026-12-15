// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import sawsbuckArt from "../assets/sawsbuck-art.webp";
import emolgaArt from "../assets/emolga-art.webp";
import karrablastArt from "../assets/karrablast-art.webp";
import escavalierArt from "../assets/escavalier-art.webp";
import foongusArt from "../assets/foongus-art.webp";
import amoongussArt from "../assets/amoonguss-art.webp";
import frillishArt from "../assets/frillish-art.webp";
import jellicentArt from "../assets/jellicent-art.webp";
import alomomolaArt from "../assets/alomomola-art.webp";
import joltikArt from "../assets/joltik-art.webp";
import galvantulaArt from "../assets/galvantula-art.webp";
import ferroseedArt from "../assets/ferroseed-art.webp";
import ferrothornArt from "../assets/ferrothorn-art.webp";
import klinkArt from "../assets/klink-art.webp";
import klangArt from "../assets/klang-art.webp";
import klinklangArt from "../assets/klinklang-art.webp";
import fraxureArt from "../assets/fraxure-art.webp";
import haxorusArt from "../assets/haxorus-art.webp";
import cubchooArt from "../assets/cubchoo-art.webp";
import bearticArt from "../assets/beartic-art.webp";
import tynamoArt from "../assets/tynamo-art.webp";
import eelektrikArt from "../assets/eelektrik-art.webp";
import eelektrossArt from "../assets/eelektross-art.webp";
import elgyemArt from "../assets/elgyem-art.webp";
import beheeyemArt from "../assets/beheeyem-art.webp";
import litwickArt from "../assets/litwick-art.webp";
import lampentArt from "../assets/lampent-art.webp";
import chandelureArt from "../assets/chandelure-art.webp";
import axewArt from "../assets/axew-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  sawsbuck: { src: sawsbuckArt, objectPosition: "50% 50%" },
  emolga: { src: emolgaArt, objectPosition: "50% 50%" },
  karrablast: { src: karrablastArt, objectPosition: "50% 50%" },
  escavalier: { src: escavalierArt, objectPosition: "50% 50%" },
  foongus: { src: foongusArt, objectPosition: "50% 50%" },
  amoonguss: { src: amoongussArt, objectPosition: "50% 50%" },
  frillish: { src: frillishArt, objectPosition: "50% 50%" },
  jellicent: { src: jellicentArt, objectPosition: "50% 50%" },
  alomomola: { src: alomomolaArt, objectPosition: "50% 50%" },
  joltik: { src: joltikArt, objectPosition: "50% 50%" },
  galvantula: { src: galvantulaArt, objectPosition: "50% 50%" },
  ferroseed: { src: ferroseedArt, objectPosition: "50% 50%" },
  ferrothorn: { src: ferrothornArt, objectPosition: "50% 50%" },
  klink: { src: klinkArt, objectPosition: "50% 50%" },
  klang: { src: klangArt, objectPosition: "50% 50%" },
  klinklang: { src: klinklangArt, objectPosition: "50% 50%" },
  fraxure: { src: fraxureArt, objectPosition: "50% 50%" },
  haxorus: { src: haxorusArt, objectPosition: "50% 50%" },
  cubchoo: { src: cubchooArt, objectPosition: "50% 50%" },
  beartic: { src: bearticArt, objectPosition: "50% 50%" },
  tynamo: { src: tynamoArt, objectPosition: "50% 50%" },
  eelektrik: { src: eelektrikArt, objectPosition: "50% 50%" },
  eelektross: { src: eelektrossArt, objectPosition: "50% 50%" },
  elgyem: { src: elgyemArt, objectPosition: "50% 50%" },
  beheeyem: { src: beheeyemArt, objectPosition: "50% 50%" },
  litwick: { src: litwickArt, objectPosition: "50% 50%" },
  lampent: { src: lampentArt, objectPosition: "50% 50%" },
  chandelure: { src: chandelureArt, objectPosition: "50% 50%" },
  axew: { src: axewArt, objectPosition: "50% 50%" },
};
