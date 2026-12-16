// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import rillaboomArt from "../assets/rillaboom-art.webp";
import rillaboomGigantamaxArt from "../assets/rillaboom-gigantamax-art.webp";
import scorbunnyArt from "../assets/scorbunny-art.webp";
import rabootArt from "../assets/raboot-art.webp";
import cinderaceArt from "../assets/cinderace-art.webp";
import cinderaceGigantamaxArt from "../assets/cinderace-gigantamax-art.webp";
import sobbleArt from "../assets/sobble-art.webp";
import drizzileArt from "../assets/drizzile-art.webp";
import inteleonArt from "../assets/inteleon-art.webp";
import inteleonGigantamaxArt from "../assets/inteleon-gigantamax-art.webp";
import skwovetArt from "../assets/skwovet-art.webp";
import greedentArt from "../assets/greedent-art.webp";
import rookideeArt from "../assets/rookidee-art.webp";
import corvisquireArt from "../assets/corvisquire-art.webp";
import corviknightArt from "../assets/corviknight-art.webp";
import corviknightGigantamaxArt from "../assets/corviknight-gigantamax-art.webp";
import blipbugArt from "../assets/blipbug-art.webp";
import dottlerArt from "../assets/dottler-art.webp";
import orbeetleArt from "../assets/orbeetle-art.webp";
import orbeetleGigantamaxArt from "../assets/orbeetle-gigantamax-art.webp";
import nickitArt from "../assets/nickit-art.webp";
import thievulArt from "../assets/thievul-art.webp";
import gossifleurArt from "../assets/gossifleur-art.webp";
import eldegossArt from "../assets/eldegoss-art.webp";
import woolooArt from "../assets/wooloo-art.webp";
import dubwoolArt from "../assets/dubwool-art.webp";
import chewtleArt from "../assets/chewtle-art.webp";
import drednawArt from "../assets/drednaw-art.webp";
import drednawGigantamaxArt from "../assets/drednaw-gigantamax-art.webp";
import yamperArt from "../assets/yamper-art.webp";
import boltundArt from "../assets/boltund-art.webp";
import rolycolyArt from "../assets/rolycoly-art.webp";
import carkolArt from "../assets/carkol-art.webp";
import coalossalArt from "../assets/coalossal-art.webp";
import coalossalGigantamaxArt from "../assets/coalossal-gigantamax-art.webp";
import applinArt from "../assets/applin-art.webp";
import flappleArt from "../assets/flapple-art.webp";
import flappleGigantamaxArt from "../assets/flapple-gigantamax-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  rillaboom: { src: rillaboomArt, objectPosition: "50% 50%" },
  "rillaboom-gigantamax": { src: rillaboomGigantamaxArt, objectPosition: "50% 50%" },
  scorbunny: { src: scorbunnyArt, objectPosition: "50% 50%" },
  raboot: { src: rabootArt, objectPosition: "50% 50%" },
  cinderace: { src: cinderaceArt, objectPosition: "50% 50%" },
  "cinderace-gigantamax": { src: cinderaceGigantamaxArt, objectPosition: "50% 50%" },
  sobble: { src: sobbleArt, objectPosition: "50% 50%" },
  drizzile: { src: drizzileArt, objectPosition: "50% 50%" },
  inteleon: { src: inteleonArt, objectPosition: "50% 50%" },
  "inteleon-gigantamax": { src: inteleonGigantamaxArt, objectPosition: "50% 50%" },
  skwovet: { src: skwovetArt, objectPosition: "50% 50%" },
  greedent: { src: greedentArt, objectPosition: "50% 50%" },
  rookidee: { src: rookideeArt, objectPosition: "50% 50%" },
  corvisquire: { src: corvisquireArt, objectPosition: "50% 50%" },
  corviknight: { src: corviknightArt, objectPosition: "50% 50%" },
  "corviknight-gigantamax": { src: corviknightGigantamaxArt, objectPosition: "50% 50%" },
  blipbug: { src: blipbugArt, objectPosition: "50% 50%" },
  dottler: { src: dottlerArt, objectPosition: "50% 50%" },
  orbeetle: { src: orbeetleArt, objectPosition: "50% 50%" },
  "orbeetle-gigantamax": { src: orbeetleGigantamaxArt, objectPosition: "50% 50%" },
  nickit: { src: nickitArt, objectPosition: "50% 50%" },
  thievul: { src: thievulArt, objectPosition: "50% 50%" },
  gossifleur: { src: gossifleurArt, objectPosition: "50% 50%" },
  eldegoss: { src: eldegossArt, objectPosition: "50% 50%" },
  wooloo: { src: woolooArt, objectPosition: "50% 50%" },
  dubwool: { src: dubwoolArt, objectPosition: "50% 50%" },
  chewtle: { src: chewtleArt, objectPosition: "50% 50%" },
  drednaw: { src: drednawArt, objectPosition: "50% 50%" },
  "drednaw-gigantamax": { src: drednawGigantamaxArt, objectPosition: "50% 50%" },
  yamper: { src: yamperArt, objectPosition: "50% 50%" },
  boltund: { src: boltundArt, objectPosition: "50% 50%" },
  rolycoly: { src: rolycolyArt, objectPosition: "50% 50%" },
  carkol: { src: carkolArt, objectPosition: "50% 50%" },
  coalossal: { src: coalossalArt, objectPosition: "50% 50%" },
  "coalossal-gigantamax": { src: coalossalGigantamaxArt, objectPosition: "50% 50%" },
  applin: { src: applinArt, objectPosition: "50% 50%" },
  flapple: { src: flappleArt, objectPosition: "50% 50%" },
  "flapple-gigantamax": { src: flappleGigantamaxArt, objectPosition: "50% 50%" },
};
