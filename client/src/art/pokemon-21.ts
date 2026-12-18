// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import azfloetteArt from "../assets/azfloette-art.webp";
import pyroarArt from "../assets/pyroar-art.webp";
import flabebeArt from "../assets/flabebe-art.webp";
import floetteArt from "../assets/floette-art-v2.webp"; // nda-floette-photo-v1
import florgesArt from "../assets/florges-art.webp";
import skiddoArt from "../assets/skiddo-art.webp";
import gogoatArt from "../assets/gogoat-art.webp";
import panchamArt from "../assets/pancham-art.webp";
import pangoroArt from "../assets/pangoro-art.webp";
import furfrouArt from "../assets/furfrou-art.webp";
import espurrArt from "../assets/espurr-art.webp";
import meowsticArt from "../assets/meowstic-art.webp";
import honedgeArt from "../assets/honedge-art.webp";
import doubladeArt from "../assets/doublade-art.webp";
import aegislashArt from "../assets/aegislash-art.webp";
import spritzeeArt from "../assets/spritzee-art.webp";
import aromatisseArt from "../assets/aromatisse-art.webp";
import swirlixArt from "../assets/swirlix-art.webp";
import slurpuffArt from "../assets/slurpuff-art.webp";
import inkayArt from "../assets/inkay-art.webp";
import malamarArt from "../assets/malamar-art-v2.webp";
import binacleArt from "../assets/binacle-art.webp";
import barbaracleArt from "../assets/barbaracle-art.webp";
import skrelpArt from "../assets/skrelp-art.webp";
import dragalgeArt from "../assets/dragalge-art.webp";
import clauncherArt from "../assets/clauncher-art.webp";
import clawitzerArt from "../assets/clawitzer-art.webp";
import helioptileArt from "../assets/helioptile-art.webp";
import helioliskArt from "../assets/heliolisk-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  azfloette: { src: azfloetteArt, objectPosition: "50% 50%" },
  pyroar: { src: pyroarArt, objectPosition: "50% 50%" },
  flabebe: { src: flabebeArt, objectPosition: "50% 50%" },
  floette: { src: floetteArt, objectPosition: "50% 50%" },
  florges: { src: florgesArt, objectPosition: "50% 50%" },
  skiddo: { src: skiddoArt, objectPosition: "50% 50%" },
  gogoat: { src: gogoatArt, objectPosition: "50% 50%" },
  pancham: { src: panchamArt, objectPosition: "50% 50%" },
  pangoro: { src: pangoroArt, objectPosition: "50% 50%" },
  furfrou: { src: furfrouArt, objectPosition: "50% 50%" },
  espurr: { src: espurrArt, objectPosition: "50% 50%" },
  meowstic: { src: meowsticArt, objectPosition: "50% 50%" },
  honedge: { src: honedgeArt, objectPosition: "50% 50%" },
  doublade: { src: doubladeArt, objectPosition: "50% 50%" },
  aegislash: { src: aegislashArt, objectPosition: "50% 50%" },
  spritzee: { src: spritzeeArt, objectPosition: "50% 50%" },
  aromatisse: { src: aromatisseArt, objectPosition: "50% 50%" },
  swirlix: { src: swirlixArt, objectPosition: "50% 50%" },
  slurpuff: { src: slurpuffArt, objectPosition: "50% 50%" },
  inkay: { src: inkayArt, objectPosition: "50% 50%" },
  malamar: { src: malamarArt, objectPosition: "50% 50%" },
  binacle: { src: binacleArt, objectPosition: "50% 50%" },
  barbaracle: { src: barbaracleArt, objectPosition: "50% 50%" },
  skrelp: { src: skrelpArt, objectPosition: "50% 50%" },
  dragalge: { src: dragalgeArt, objectPosition: "50% 50%" },
  clauncher: { src: clauncherArt, objectPosition: "50% 50%" },
  clawitzer: { src: clawitzerArt, objectPosition: "50% 50%" },
  helioptile: { src: helioptileArt, objectPosition: "50% 50%" },
  heliolisk: { src: helioliskArt, objectPosition: "50% 50%" },
};
