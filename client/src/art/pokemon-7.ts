// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import nuzleafArt from "../assets/nuzleaf-art.webp";
import shiftryArt from "../assets/shiftry-art.webp";
import taillowArt from "../assets/taillow-art.webp";
import swellowArt from "../assets/swellow-art.webp";
import wingullArt from "../assets/wingull-art.webp";
import pelipperArt from "../assets/pelipper-art.webp";
import raltsArt from "../assets/ralts-art.webp";
import kirliaArt from "../assets/kirlia-art.webp";
import gardevoirArt from "../assets/gardevoir-art.webp";
import galladeArt from "../assets/gallade-art.webp";
import surskitArt from "../assets/surskit-art.webp";
import masquerainArt from "../assets/masquerain-art.webp";
import shroomishArt from "../assets/shroomish-art.webp";
import breloomArt from "../assets/breloom-art.webp";
import slakothArt from "../assets/slakoth-art.webp";
import vigorothArt from "../assets/vigoroth-art.webp";
import slakingArt from "../assets/slaking-art.webp";
import nincadaArt from "../assets/nincada-art.webp";
import ninjaskArt from "../assets/ninjask-art.webp";
import shedinjaArt from "../assets/shedinja-art.webp";
import whismurArt from "../assets/whismur-art.webp";
import loudredArt from "../assets/loudred-art.webp";
import exploudArt from "../assets/exploud-art.webp";
import makuhitaArt from "../assets/makuhita-art.webp";
import hariyamaArt from "../assets/hariyama-art.webp";
import azurillArt from "../assets/azurill-art.webp";
import nosepassArt from "../assets/nosepass-art.webp";
import probopassArt from "../assets/probopass-art.webp";
import skittyArt from "../assets/skitty-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  nuzleaf: { src: nuzleafArt, objectPosition: "50% 50%" },
  shiftry: { src: shiftryArt, objectPosition: "50% 50%" },
  taillow: { src: taillowArt, objectPosition: "50% 50%" },
  swellow: { src: swellowArt, objectPosition: "50% 50%" },
  wingull: { src: wingullArt, objectPosition: "50% 50%" },
  pelipper: { src: pelipperArt, objectPosition: "50% 50%" },
  ralts: { src: raltsArt, objectPosition: "50% 50%" },
  kirlia: { src: kirliaArt, objectPosition: "50% 50%" },
  gardevoir: { src: gardevoirArt, objectPosition: "50% 50%" },
  gallade: { src: galladeArt, objectPosition: "50% 50%" },
  surskit: { src: surskitArt, objectPosition: "50% 50%" },
  masquerain: { src: masquerainArt, objectPosition: "50% 50%" },
  shroomish: { src: shroomishArt, objectPosition: "50% 50%" },
  breloom: { src: breloomArt, objectPosition: "50% 50%" },
  slakoth: { src: slakothArt, objectPosition: "50% 50%" },
  vigoroth: { src: vigorothArt, objectPosition: "50% 50%" },
  slaking: { src: slakingArt, objectPosition: "50% 50%" },
  nincada: { src: nincadaArt, objectPosition: "50% 50%" },
  ninjask: { src: ninjaskArt, objectPosition: "50% 50%" },
  shedinja: { src: shedinjaArt, objectPosition: "50% 50%" },
  whismur: { src: whismurArt, objectPosition: "50% 50%" },
  loudred: { src: loudredArt, objectPosition: "50% 50%" },
  exploud: { src: exploudArt, objectPosition: "50% 50%" },
  makuhita: { src: makuhitaArt, objectPosition: "50% 50%" },
  hariyama: { src: hariyamaArt, objectPosition: "50% 50%" },
  azurill: { src: azurillArt, objectPosition: "50% 50%" },
  nosepass: { src: nosepassArt, objectPosition: "50% 50%" },
  probopass: { src: probopassArt, objectPosition: "50% 50%" },
  skitty: { src: skittyArt, objectPosition: "50% 50%" },
};
