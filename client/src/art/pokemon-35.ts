// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import appletunArt from "../assets/appletun-art.webp";
import appletunGigantamaxArt from "../assets/appletun-gigantamax-art.webp";
import silicobraArt from "../assets/silicobra-art.webp";
import sandacondaArt from "../assets/sandaconda-art.webp";
import sandacondaGigantamaxArt from "../assets/sandaconda-gigantamax-art.webp";
import cramorantArt from "../assets/cramorant-art.webp";
import arrokudaArt from "../assets/arrokuda-art.webp";
import barraskewdaArt from "../assets/barraskewda-art.webp";
import toxelArt from "../assets/toxel-art.webp";
import toxtricityArt from "../assets/toxtricity-art.webp";
import toxtricityGigantamaxArt from "../assets/toxtricity-gigantamax-art.webp";
import sizzlipedeArt from "../assets/sizzlipede-art.webp";
import centiskorchArt from "../assets/centiskorch-art.webp";
import centiskorchGigantamaxArt from "../assets/centiskorch-gigantamax-art.webp";
import clobbopusArt from "../assets/clobbopus-art.webp";
import grapploctArt from "../assets/grapploct-art.webp";
import sinisteaArt from "../assets/sinistea-art.webp";
import polteageistArt from "../assets/polteageist-art.webp";
import hatennaArt from "../assets/hatenna-art.webp";
import hattremArt from "../assets/hattrem-art.webp";
import hattereneArt from "../assets/hatterene-art-v2.webp"; // nda-hatterene-photo-v1
import hattereneGigantamaxArt from "../assets/hatterene-gigantamax-art.webp";
import impidimpArt from "../assets/impidimp-art.webp";
import morgremArt from "../assets/morgrem-art.webp";
import grimmsnarlArt from "../assets/grimmsnarl-art.webp";
import grimmsnarlGigantamaxArt from "../assets/grimmsnarl-gigantamax-art.webp";
import perrserkerArt from "../assets/perrserker-art.webp";
import cursolaArt from "../assets/cursola-art.webp";
import sirfetchdArt from "../assets/sirfetchd-art.webp";
import mrrimeArt from "../assets/mrrime-art.webp";
import milceryArt from "../assets/milcery-art.webp";
import alcremieArt from "../assets/alcremie-art.webp";
import alcremieGigantamaxArt from "../assets/alcremie-gigantamax-art.webp";
import falinksArt from "../assets/falinks-art.webp";
import pincurchinArt from "../assets/pincurchin-art.webp";
import snomArt from "../assets/snom-art.webp";
import frosmothArt from "../assets/frosmoth-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  appletun: { src: appletunArt, objectPosition: "50% 50%" },
  "appletun-gigantamax": { src: appletunGigantamaxArt, objectPosition: "50% 50%" },
  silicobra: { src: silicobraArt, objectPosition: "50% 50%" },
  sandaconda: { src: sandacondaArt, objectPosition: "50% 50%" },
  "sandaconda-gigantamax": { src: sandacondaGigantamaxArt, objectPosition: "50% 50%" },
  cramorant: { src: cramorantArt, objectPosition: "50% 50%" },
  arrokuda: { src: arrokudaArt, objectPosition: "50% 50%" },
  barraskewda: { src: barraskewdaArt, objectPosition: "50% 50%" },
  toxel: { src: toxelArt, objectPosition: "50% 50%" },
  toxtricity: { src: toxtricityArt, objectPosition: "50% 50%" },
  "toxtricity-gigantamax": { src: toxtricityGigantamaxArt, objectPosition: "50% 50%" },
  sizzlipede: { src: sizzlipedeArt, objectPosition: "50% 50%" },
  centiskorch: { src: centiskorchArt, objectPosition: "50% 50%" },
  "centiskorch-gigantamax": { src: centiskorchGigantamaxArt, objectPosition: "50% 50%" },
  clobbopus: { src: clobbopusArt, objectPosition: "50% 50%" },
  grapploct: { src: grapploctArt, objectPosition: "50% 50%" },
  sinistea: { src: sinisteaArt, objectPosition: "50% 50%" },
  polteageist: { src: polteageistArt, objectPosition: "50% 50%" },
  hatenna: { src: hatennaArt, objectPosition: "50% 50%" },
  hattrem: { src: hattremArt, objectPosition: "50% 50%" },
  hatterene: { src: hattereneArt, objectPosition: "50% 50%" },
  "hatterene-gigantamax": { src: hattereneGigantamaxArt, objectPosition: "50% 50%" },
  impidimp: { src: impidimpArt, objectPosition: "50% 50%" },
  morgrem: { src: morgremArt, objectPosition: "50% 50%" },
  grimmsnarl: { src: grimmsnarlArt, objectPosition: "50% 50%" },
  "grimmsnarl-gigantamax": { src: grimmsnarlGigantamaxArt, objectPosition: "50% 50%" },
  perrserker: { src: perrserkerArt, objectPosition: "50% 50%" },
  cursola: { src: cursolaArt, objectPosition: "50% 50%" },
  sirfetchd: { src: sirfetchdArt, objectPosition: "50% 50%" },
  mrrime: { src: mrrimeArt, objectPosition: "50% 50%" },
  milcery: { src: milceryArt, objectPosition: "50% 50%" },
  alcremie: { src: alcremieArt, objectPosition: "50% 50%" },
  "alcremie-gigantamax": { src: alcremieGigantamaxArt, objectPosition: "50% 50%" },
  falinks: { src: falinksArt, objectPosition: "50% 50%" },
  pincurchin: { src: pincurchinArt, objectPosition: "50% 50%" },
  snom: { src: snomArt, objectPosition: "50% 50%" },
  frosmoth: { src: frosmothArt, objectPosition: "50% 50%" },
};
