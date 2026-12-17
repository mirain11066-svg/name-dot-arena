// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import mateoArt from "../assets/mateo-art.webp";
import gonaishinArt from "../assets/gonaishin-art.webp";
import smeargleArt from "../assets/smeargle-art.webp";
import tyrogueArt from "../assets/tyrogue-art.webp";
import hitmontopArt from "../assets/hitmontop-art.webp";
import smoochumArt from "../assets/smoochum-art.webp";
import elekidArt from "../assets/elekid-art.webp";
import magbyArt from "../assets/magby-art.webp";
import miltankArt from "../assets/miltank-art.webp";
import blisseyArt from "../assets/blissey-art.webp";
import raikouArt from "../assets/raikou-art.webp";
import enteiArt from "../assets/entei-art.webp";
import suicuneArt from "../assets/suicune-art.webp";
import larvitarArt from "../assets/larvitar-art.webp";
import pupitarArt from "../assets/pupitar-art.webp";
import tyranitarArt from "../assets/tyranitar-art.webp";
import lugiaArt from "../assets/lugia-art.webp";
import kanariArt from "../assets/kanari-art.webp";
import hoohArt from "../assets/hooh-art.webp";
import celebiArt from "../assets/celebi-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  mateo: { src: mateoArt, objectPosition: "50% 50%" },
  gonaishin: { src: gonaishinArt, objectPosition: "50% 50%" },
  smeargle: { src: smeargleArt, objectPosition: "50% 50%" },
  tyrogue: { src: tyrogueArt, objectPosition: "50% 50%" },
  hitmontop: { src: hitmontopArt, objectPosition: "50% 50%" },
  smoochum: { src: smoochumArt, objectPosition: "50% 50%" },
  elekid: { src: elekidArt, objectPosition: "50% 50%" },
  magby: { src: magbyArt, objectPosition: "50% 50%" },
  miltank: { src: miltankArt, objectPosition: "50% 50%" },
  blissey: { src: blisseyArt, objectPosition: "50% 50%" },
  raikou: { src: raikouArt, objectPosition: "50% 50%" },
  entei: { src: enteiArt, objectPosition: "50% 50%" },
  suicune: { src: suicuneArt, objectPosition: "50% 50%" },
  larvitar: { src: larvitarArt, objectPosition: "50% 50%" },
  pupitar: { src: pupitarArt, objectPosition: "50% 50%" },
  tyranitar: { src: tyranitarArt, objectPosition: "50% 50%" },
  lugia: { src: lugiaArt, objectPosition: "50% 50%" },
  kanari: { src: kanariArt, objectPosition: "50% 42%" },
  hooh: { src: hoohArt, objectPosition: "50% 50%" },
  celebi: { src: celebiArt, objectPosition: "50% 50%" },
};
