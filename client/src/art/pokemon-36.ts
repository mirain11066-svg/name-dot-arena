// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import ultranecrozmaArt from "../assets/ultranecrozma-art.webp";
import stonjournerArt from "../assets/stonjourner-art.webp";
import eiscueArt from "../assets/eiscue-art.webp";
import indeedeeArt from "../assets/indeedee-art.webp";
import morpekoArt from "../assets/morpeko-art.webp";
import cufantArt from "../assets/cufant-art.webp";
import copperajahArt from "../assets/copperajah-art.webp";
import copperajahGigantamaxArt from "../assets/copperajah-gigantamax-art.webp";
import duraludonArt from "../assets/duraludon-art.webp";
import archaludonArt from "../assets/archaludon-art.webp";
import dreepyArt from "../assets/dreepy-art.webp";
import drakloakArt from "../assets/drakloak-art.webp";
import dragapultArt from "../assets/dragapult-art-v2.webp"; // nda-dragapult-fixed-v1
import zacianArt from "../assets/zacian-art.webp";
import zamazentaArt from "../assets/zamazenta-art.webp";
import eternatusArt from "../assets/eternatus-art.webp";
import eternatusGigantamaxArt from "../assets/eternatus-gigantamax-art.webp";
import kubfuArt from "../assets/kubfu-art.webp";
import urshifuArt from "../assets/urshifu-art.webp";
import urshifuSingleArt from "../assets/urshifu-single-art.webp";
import urshifuRapidArt from "../assets/urshifu-rapid-art.webp";
import urshifuRapidGigantamaxArt from "../assets/urshifu-rapid-gigantamax-art.webp";
import urshifuSingleGigantamaxArt from "../assets/urshifu-single-gigantamax-art.webp";
import zarudeArt from "../assets/zarude-art.webp";
import gmeowthArt from "../assets/gmeowth-art.webp";
import gsandslashArt from "../assets/gsandslash-art.webp";
import gninetalesArt from "../assets/gninetales-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  ultranecrozma: { src: ultranecrozmaArt, objectPosition: "50% 50%" },
  stonjourner: { src: stonjournerArt, objectPosition: "50% 50%" },
  eiscue: { src: eiscueArt, objectPosition: "50% 50%" },
  indeedee: { src: indeedeeArt, objectPosition: "50% 50%" },
  morpeko: { src: morpekoArt, objectPosition: "50% 50%" },
  cufant: { src: cufantArt, objectPosition: "50% 50%" },
  copperajah: { src: copperajahArt, objectPosition: "50% 50%" },
  "copperajah-gigantamax": { src: copperajahGigantamaxArt, objectPosition: "50% 50%" },
  duraludon: { src: duraludonArt, objectPosition: "50% 50%" },
  archaludon: { src: archaludonArt, objectPosition: "50% 50%" },
  dreepy: { src: dreepyArt, objectPosition: "50% 50%" },
  drakloak: { src: drakloakArt, objectPosition: "50% 50%" },
  dragapult: { src: dragapultArt, objectPosition: "50% 50%" },
  zacian: { src: zacianArt, objectPosition: "50% 50%" },
  zamazenta: { src: zamazentaArt, objectPosition: "50% 50%" },
  eternatus: { src: eternatusArt, objectPosition: "50% 50%" },
  "eternatus-gigantamax": { src: eternatusGigantamaxArt, objectPosition: "50% 50%" },
  kubfu: { src: kubfuArt, objectPosition: "50% 50%" },
  urshifu: { src: urshifuArt, objectPosition: "50% 50%" },
  "urshifu-single": { src: urshifuSingleArt, objectPosition: "50% 50%" },
  "urshifu-rapid": { src: urshifuRapidArt, objectPosition: "50% 50%" },
  "urshifu-rapid-gigantamax": { src: urshifuRapidGigantamaxArt, objectPosition: "50% 50%" },
  "urshifu-single-gigantamax": { src: urshifuSingleGigantamaxArt, objectPosition: "50% 50%" },
  zarude: { src: zarudeArt, objectPosition: "50% 50%" },
  gmeowth: { src: gmeowthArt, objectPosition: "50% 50%" },
  gsandslash: { src: gsandslashArt, objectPosition: "50% 50%" },
  gninetales: { src: gninetalesArt, objectPosition: "50% 50%" },
};
