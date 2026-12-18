// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import tropiusArt from "../assets/tropius-art.webp";
import chimechoArt from "../assets/chimecho-art.webp";
import absolArt from "../assets/absol-art.webp";
import wynautArt from "../assets/wynaut-art.webp";
import snoruntArt from "../assets/snorunt-art.webp";
import glalieArt from "../assets/glalie-art.webp";
import froslassArt from "../assets/froslass-art.webp";
import sphealArt from "../assets/spheal-art.webp";
import sealeoArt from "../assets/sealeo-art.webp";
import walreinArt from "../assets/walrein-art.webp";
import clamperlArt from "../assets/clamperl-art.webp";
import huntailArt from "../assets/huntail-art.webp";
import gorebyssArt from "../assets/gorebyss-art.webp";
import relicanthArt from "../assets/relicanth-art.webp";
import luvdiscArt from "../assets/luvdisc-art.webp";
import bagonArt from "../assets/bagon-art.webp";
import shelgonArt from "../assets/shelgon-art.webp";
import salamenceArt from "../assets/salamence-art.webp";
import beldumArt from "../assets/beldum-art.webp";
import metangArt from "../assets/metang-art.webp";
import regirockArt from "../assets/regirock-art.webp";
import regiceArt from "../assets/regice-art.webp";
import registeelArt from "../assets/registeel-art.webp";
import latiasArt from "../assets/latias-art.webp";
import latiosArt from "../assets/latios-art.webp";
import kyogreArt from "../assets/kyogre-art-v2.webp";
import groudonArt from "../assets/groudon-art-v2.webp";
import rayquazaArt from "../assets/rayquaza-art.webp";
import jirachiArt from "../assets/jirachi-art-prev.webp"; // nda-jirachi-prev-art-v1
import regielekiArt from "../assets/regieleki-art-v1.webp"; // nda-regieleki-fixed-v1
import regidragoArt from "../assets/regidrago-art-v1.webp"; // nda-regidrago-fixed-v1

export const ART: Record<string, { src: string; objectPosition: string }> = {
  tropius: { src: tropiusArt, objectPosition: "50% 50%" },
  chimecho: { src: chimechoArt, objectPosition: "50% 50%" },
  absol: { src: absolArt, objectPosition: "50% 50%" },
  wynaut: { src: wynautArt, objectPosition: "50% 50%" },
  snorunt: { src: snoruntArt, objectPosition: "50% 50%" },
  glalie: { src: glalieArt, objectPosition: "50% 50%" },
  froslass: { src: froslassArt, objectPosition: "50% 50%" },
  spheal: { src: sphealArt, objectPosition: "50% 50%" },
  sealeo: { src: sealeoArt, objectPosition: "50% 50%" },
  walrein: { src: walreinArt, objectPosition: "50% 50%" },
  clamperl: { src: clamperlArt, objectPosition: "50% 50%" },
  huntail: { src: huntailArt, objectPosition: "50% 50%" },
  gorebyss: { src: gorebyssArt, objectPosition: "50% 50%" },
  relicanth: { src: relicanthArt, objectPosition: "50% 50%" },
  luvdisc: { src: luvdiscArt, objectPosition: "50% 50%" },
  bagon: { src: bagonArt, objectPosition: "50% 50%" },
  shelgon: { src: shelgonArt, objectPosition: "50% 50%" },
  salamence: { src: salamenceArt, objectPosition: "50% 50%" },
  beldum: { src: beldumArt, objectPosition: "50% 50%" },
  metang: { src: metangArt, objectPosition: "50% 50%" },
  regirock: { src: regirockArt, objectPosition: "50% 50%" },
  regice: { src: regiceArt, objectPosition: "50% 50%" },
  registeel: { src: registeelArt, objectPosition: "50% 50%" },
  latias: { src: latiasArt, objectPosition: "50% 50%" },
  latios: { src: latiosArt, objectPosition: "50% 50%" },
  kyogre: { src: kyogreArt, objectPosition: "50% 50%" },
  groudon: { src: groudonArt, objectPosition: "50% 50%" },
  rayquaza: { src: rayquazaArt, objectPosition: "50% 50%" },
  jirachi: { src: jirachiArt, objectPosition: "50% 50%" },
  regieleki: { src: regielekiArt, objectPosition: "50% 50%" }, // nda-regieleki-fixed-v1
  regidrago: { src: regidragoArt, objectPosition: "50% 50%" }, // nda-regidrago-fixed-v1
};
