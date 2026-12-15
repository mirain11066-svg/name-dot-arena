// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import palpitoadArt from "../assets/palpitoad-art.webp";
import seismitoadArt from "../assets/seismitoad-art.webp";
import throhArt from "../assets/throh-art.webp";
import sawkArt from "../assets/sawk-art.webp";
import sewaddleArt from "../assets/sewaddle-art.webp";
import swadloonArt from "../assets/swadloon-art.webp";
import leavannyArt from "../assets/leavanny-art.webp";
import venipedeArt from "../assets/venipede-art.webp";
import whirlipedeArt from "../assets/whirlipede-art.webp";
import scolipedeArt from "../assets/scolipede-art.webp";
import cottoneeArt from "../assets/cottonee-art.webp";
import whimsicottArt from "../assets/whimsicott-art.webp";
import petililArt from "../assets/petilil-art.webp";
import lilligantArt from "../assets/lilligant-art.webp";
import hlilligantArt from "../assets/hlilligant-art.webp";
import basculinArt from "../assets/basculin-art.webp";
import basculegionArt from "../assets/basculegion-art.webp";
import sandileArt from "../assets/sandile-art.webp";
import krokorokArt from "../assets/krokorok-art.webp";
import krookodileArt from "../assets/krookodile-art.webp";
import darumakaArt from "../assets/darumaka-art.webp";
import darmanitanArt from "../assets/darmanitan-art.webp";
import gdarumakaArt from "../assets/gdarumaka-art.webp";
import gdarmanitanArt from "../assets/gdarmanitan-art.webp";
import maractusArt from "../assets/maractus-art.webp";
import dwebbleArt from "../assets/dwebble-art.webp";
import crustleArt from "../assets/crustle-art.webp";
import scraggyArt from "../assets/scraggy-art.webp";
import scraftyArt from "../assets/scrafty-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  palpitoad: { src: palpitoadArt, objectPosition: "50% 50%" },
  seismitoad: { src: seismitoadArt, objectPosition: "50% 50%" },
  throh: { src: throhArt, objectPosition: "50% 50%" },
  sawk: { src: sawkArt, objectPosition: "50% 50%" },
  sewaddle: { src: sewaddleArt, objectPosition: "50% 50%" },
  swadloon: { src: swadloonArt, objectPosition: "50% 50%" },
  leavanny: { src: leavannyArt, objectPosition: "50% 50%" },
  venipede: { src: venipedeArt, objectPosition: "50% 50%" },
  whirlipede: { src: whirlipedeArt, objectPosition: "50% 50%" },
  scolipede: { src: scolipedeArt, objectPosition: "50% 50%" },
  cottonee: { src: cottoneeArt, objectPosition: "50% 50%" },
  whimsicott: { src: whimsicottArt, objectPosition: "50% 50%" },
  petilil: { src: petililArt, objectPosition: "50% 50%" },
  lilligant: { src: lilligantArt, objectPosition: "50% 50%" },
  hlilligant: { src: hlilligantArt, objectPosition: "50% 50%" },
  basculin: { src: basculinArt, objectPosition: "50% 50%" },
  basculegion: { src: basculegionArt, objectPosition: "50% 50%" },
  sandile: { src: sandileArt, objectPosition: "50% 50%" },
  krokorok: { src: krokorokArt, objectPosition: "50% 50%" },
  krookodile: { src: krookodileArt, objectPosition: "50% 50%" },
  darumaka: { src: darumakaArt, objectPosition: "50% 50%" },
  darmanitan: { src: darmanitanArt, objectPosition: "50% 50%" },
  gdarumaka: { src: gdarumakaArt, objectPosition: "50% 50%" },
  gdarmanitan: { src: gdarmanitanArt, objectPosition: "50% 50%" },
  maractus: { src: maractusArt, objectPosition: "50% 50%" },
  dwebble: { src: dwebbleArt, objectPosition: "50% 50%" },
  crustle: { src: crustleArt, objectPosition: "50% 50%" },
  scraggy: { src: scraggyArt, objectPosition: "50% 50%" },
  scrafty: { src: scraftyArt, objectPosition: "50% 50%" },
};
