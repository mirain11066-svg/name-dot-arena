// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import kinglerArt from "../assets/kingler-art.webp";
import kinglerGigantamaxArt from "../assets/kingler-gigantamax-art.webp";
import voltorbArt from "../assets/voltorb-art.webp";
import hvoltorbArt from "../assets/hvoltorb-art.webp";
import electrodeArt from "../assets/electrode-art.webp";
import helectrodeArt from "../assets/helectrode-art.webp";
import exeggcuteArt from "../assets/exeggcute-art.webp";
import exeggutorArt from "../assets/exeggutor-art.webp";
import aexeggutorArt from "../assets/aexeggutor-art.webp";
import cuboneArt from "../assets/cubone-art.webp";
import marowakArt from "../assets/marowak-art.webp";
import amarowakArt from "../assets/amarowak-art.webp";
import hitmonleeArt from "../assets/hitmonlee-art.webp";
import hitmonchanArt from "../assets/hitmonchan-art.webp";
import lickitungArt from "../assets/lickitung-art.webp";
import gweezingArt from "../assets/gweezing-art.webp";
import rhyhornArt from "../assets/rhyhorn-art.webp";
import rhydonArt from "../assets/rhydon-art.webp";
import chanseyArt from "../assets/chansey-art.webp";
import tangelaArt from "../assets/tangela-art.webp";
import kangaskhanArt from "../assets/kangaskhan-art.webp";
import horseaArt from "../assets/horsea-art.webp";
import seadraArt from "../assets/seadra-art.webp";
import goldeenArt from "../assets/goldeen-art.webp";
import seakingArt from "../assets/seaking-art.webp";
import staryuArt from "../assets/staryu-art.webp";
import starmieArt from "../assets/starmie-art.webp";
import mrmimeArt from "../assets/mrmime-art.webp";
import gmrmimeArt from "../assets/gmrmime-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  kingler: { src: kinglerArt, objectPosition: "50% 50%" },
  "kingler-gigantamax": { src: kinglerGigantamaxArt, objectPosition: "50% 50%" },
  voltorb: { src: voltorbArt, objectPosition: "50% 50%" },
  hvoltorb: { src: hvoltorbArt, objectPosition: "50% 50%" },
  electrode: { src: electrodeArt, objectPosition: "50% 50%" },
  helectrode: { src: helectrodeArt, objectPosition: "50% 50%" },
  exeggcute: { src: exeggcuteArt, objectPosition: "50% 50%" },
  exeggutor: { src: exeggutorArt, objectPosition: "50% 50%" },
  aexeggutor: { src: aexeggutorArt, objectPosition: "50% 50%" },
  cubone: { src: cuboneArt, objectPosition: "50% 50%" },
  marowak: { src: marowakArt, objectPosition: "50% 50%" },
  amarowak: { src: amarowakArt, objectPosition: "50% 50%" },
  hitmonlee: { src: hitmonleeArt, objectPosition: "50% 50%" },
  hitmonchan: { src: hitmonchanArt, objectPosition: "50% 50%" },
  lickitung: { src: lickitungArt, objectPosition: "50% 50%" },
  gweezing: { src: gweezingArt, objectPosition: "50% 50%" },
  rhyhorn: { src: rhyhornArt, objectPosition: "50% 50%" },
  rhydon: { src: rhydonArt, objectPosition: "50% 50%" },
  chansey: { src: chanseyArt, objectPosition: "50% 50%" },
  tangela: { src: tangelaArt, objectPosition: "50% 50%" },
  kangaskhan: { src: kangaskhanArt, objectPosition: "50% 50%" },
  horsea: { src: horseaArt, objectPosition: "50% 50%" },
  seadra: { src: seadraArt, objectPosition: "50% 50%" },
  goldeen: { src: goldeenArt, objectPosition: "50% 50%" },
  seaking: { src: seakingArt, objectPosition: "50% 50%" },
  staryu: { src: staryuArt, objectPosition: "50% 50%" },
  starmie: { src: starmieArt, objectPosition: "50% 50%" },
  mrmime: { src: mrmimeArt, objectPosition: "50% 50%" },
  gmrmime: { src: gmrmimeArt, objectPosition: "50% 50%" },
};
