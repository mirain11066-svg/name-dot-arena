// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import scytherArt from "../assets/scyther-art.webp";
import jynxArt from "../assets/jynx-art.webp";
import electabuzzArt from "../assets/electabuzz-art.webp";
import magmarArt from "../assets/magmar-art.webp";
import pinsirArt from "../assets/pinsir-art.webp";
import taurosArt from "../assets/tauros-art.webp";
import ptauroscombatArt from "../assets/ptauroscombat-art.webp";
import ptaurosblazeArt from "../assets/ptaurosblaze-art.webp";
import ptaurosaquaArt from "../assets/ptaurosaqua-art.webp";
import magikarpArt from "../assets/magikarp-art.webp";
import gyaradosArt from "../assets/gyarados-art.webp";
import laprasArt from "../assets/lapras-art.webp";
import laprasGigantamaxArt from "../assets/lapras-gigantamax-art.webp";
import dittoArt from "../assets/ditto-art.webp";
import eeveeArt from "../assets/eevee-art.webp";
import eeveeGigantamaxArt from "../assets/eevee-gigantamax-art.webp";
import vaporeonArt from "../assets/vaporeon-art.webp";
import jolteonArt from "../assets/jolteon-art.webp";
import flareonArt from "../assets/flareon-art.webp";
import porygonArt from "../assets/porygon-art.webp";
import omanyteArt from "../assets/omanyte-art.webp";
import omastarArt from "../assets/omastar-art.webp";
import kabutoArt from "../assets/kabuto-art.webp";
import kabutopsArt from "../assets/kabutops-art.webp";
import aerodactylArt from "../assets/aerodactyl-art.webp";
import snorlaxArt from "../assets/snorlax-art.webp";
import snorlaxGigantamaxArt from "../assets/snorlax-gigantamax-art.webp";
import articunoArt from "../assets/articuno-art.webp";
import garticunoArt from "../assets/garticuno-art.webp";
import zapdosArt from "../assets/zapdos-art.webp";
import gzapdosArt from "../assets/gzapdos-art.webp";
import moltresArt from "../assets/moltres-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  scyther: { src: scytherArt, objectPosition: "50% 50%" },
  jynx: { src: jynxArt, objectPosition: "50% 50%" },
  electabuzz: { src: electabuzzArt, objectPosition: "50% 50%" },
  magmar: { src: magmarArt, objectPosition: "50% 50%" },
  pinsir: { src: pinsirArt, objectPosition: "50% 50%" },
  tauros: { src: taurosArt, objectPosition: "50% 50%" },
  ptauroscombat: { src: ptauroscombatArt, objectPosition: "50% 50%" },
  ptaurosblaze: { src: ptaurosblazeArt, objectPosition: "50% 50%" },
  ptaurosaqua: { src: ptaurosaquaArt, objectPosition: "50% 50%" },
  magikarp: { src: magikarpArt, objectPosition: "50% 50%" },
  gyarados: { src: gyaradosArt, objectPosition: "50% 50%" },
  lapras: { src: laprasArt, objectPosition: "50% 50%" },
  "lapras-gigantamax": { src: laprasGigantamaxArt, objectPosition: "50% 50%" },
  ditto: { src: dittoArt, objectPosition: "50% 50%" },
  eevee: { src: eeveeArt, objectPosition: "50% 50%" },
  "eevee-gigantamax": { src: eeveeGigantamaxArt, objectPosition: "50% 50%" },
  vaporeon: { src: vaporeonArt, objectPosition: "50% 50%" },
  jolteon: { src: jolteonArt, objectPosition: "50% 50%" },
  flareon: { src: flareonArt, objectPosition: "50% 50%" },
  porygon: { src: porygonArt, objectPosition: "50% 50%" },
  omanyte: { src: omanyteArt, objectPosition: "50% 50%" },
  omastar: { src: omastarArt, objectPosition: "50% 50%" },
  kabuto: { src: kabutoArt, objectPosition: "50% 50%" },
  kabutops: { src: kabutopsArt, objectPosition: "50% 50%" },
  aerodactyl: { src: aerodactylArt, objectPosition: "50% 50%" },
  snorlax: { src: snorlaxArt, objectPosition: "50% 50%" },
  "snorlax-gigantamax": { src: snorlaxGigantamaxArt, objectPosition: "50% 50%" },
  articuno: { src: articunoArt, objectPosition: "50% 50%" },
  garticuno: { src: garticunoArt, objectPosition: "50% 50%" },
  zapdos: { src: zapdosArt, objectPosition: "50% 50%" },
  gzapdos: { src: gzapdosArt, objectPosition: "50% 50%" },
  moltres: { src: moltresArt, objectPosition: "50% 50%" },
};
