// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import landorusArt from "../assets/landorus-art.webp";
import reshiramArt from "../assets/reshiram-art.webp";
import zekromArt from "../assets/zekrom-art.webp";
import kyuremArt from "../assets/kyurem-art.webp";
import calyrexArt from "../assets/calyrex-art.webp";
import spectrierArt from "../assets/spectrier-art.webp";
import glastrierArt from "../assets/glastrier-art.webp";
import keldeoArt from "../assets/keldeo-art.webp";
import meloettaArt from "../assets/meloetta-art.webp";
import genesectArt from "../assets/genesect-art.webp";
import chespinArt from "../assets/chespin-art.webp";
import quilladinArt from "../assets/quilladin-art.webp";
import chesnaughtArt from "../assets/chesnaught-art.webp";
import fennekinArt from "../assets/fennekin-art.webp";
import braixenArt from "../assets/braixen-art.webp";
import delphoxArt from "../assets/delphox-art.webp";
import froakieArt from "../assets/froakie-art.webp";
import frogadierArt from "../assets/frogadier-art.webp";
import greninjaArt from "../assets/greninja-art.webp";
import bunnelbyArt from "../assets/bunnelby-art.webp";
import diggersbyArt from "../assets/diggersby-art.webp";
import fletchlingArt from "../assets/fletchling-art.webp";
import fletchinderArt from "../assets/fletchinder-art.webp";
import talonflameArt from "../assets/talonflame-art.webp";
import scatterbugArt from "../assets/scatterbug-art.webp";
import spewpaArt from "../assets/spewpa-art.webp";
import vivillonArt from "../assets/vivillon-art.webp";
import litleoArt from "../assets/litleo-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  landorus: { src: landorusArt, objectPosition: "50% 50%" },
  reshiram: { src: reshiramArt, objectPosition: "50% 50%" },
  zekrom: { src: zekromArt, objectPosition: "50% 50%" },
  kyurem: { src: kyuremArt, objectPosition: "20% 50%" },
  calyrex: { src: calyrexArt, objectPosition: "50% 50%" },
  spectrier: { src: spectrierArt, objectPosition: "25% 50%" },
  glastrier: { src: glastrierArt, objectPosition: "50% 50%" },
  keldeo: { src: keldeoArt, objectPosition: "50% 50%" },
  meloetta: { src: meloettaArt, objectPosition: "50% 50%" },
  genesect: { src: genesectArt, objectPosition: "50% 50%" },
  chespin: { src: chespinArt, objectPosition: "50% 50%" },
  quilladin: { src: quilladinArt, objectPosition: "50% 50%" },
  chesnaught: { src: chesnaughtArt, objectPosition: "50% 50%" },
  fennekin: { src: fennekinArt, objectPosition: "50% 50%" },
  braixen: { src: braixenArt, objectPosition: "50% 50%" },
  delphox: { src: delphoxArt, objectPosition: "50% 50%" },
  froakie: { src: froakieArt, objectPosition: "50% 50%" },
  frogadier: { src: frogadierArt, objectPosition: "50% 50%" },
  greninja: { src: greninjaArt, objectPosition: "50% 50%" },
  bunnelby: { src: bunnelbyArt, objectPosition: "50% 50%" },
  diggersby: { src: diggersbyArt, objectPosition: "50% 50%" },
  fletchling: { src: fletchlingArt, objectPosition: "50% 50%" },
  fletchinder: { src: fletchinderArt, objectPosition: "50% 50%" },
  talonflame: { src: talonflameArt, objectPosition: "50% 50%" },
  scatterbug: { src: scatterbugArt, objectPosition: "50% 50%" },
  spewpa: { src: spewpaArt, objectPosition: "50% 50%" },
  vivillon: { src: vivillonArt, objectPosition: "50% 50%" },
  litleo: { src: litleoArt, objectPosition: "50% 50%" },
};
