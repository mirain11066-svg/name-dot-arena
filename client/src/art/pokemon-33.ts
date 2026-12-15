// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import komalaArt from "../assets/komala-art.webp";
import turtonatorArt from "../assets/turtonator-art.webp";
import togedemaruArt from "../assets/togedemaru-art.webp";
import bruxishArt from "../assets/bruxish-art.webp";
import drampaArt from "../assets/drampa-art.webp";
import dhelmiseArt from "../assets/dhelmise-art.webp";
import jangmooArt from "../assets/jangmoo-art.webp";
import hakamooArt from "../assets/hakamoo-art.webp";
import kommooArt from "../assets/kommoo-art.webp";
import tapukokoArt from "../assets/tapukoko-art.webp";
import tapuleleArt from "../assets/tapulele-art.webp";
import tapubuluArt from "../assets/tapubulu-art.webp";
import tapufiniArt from "../assets/tapufini-art.webp";
import cosmogArt from "../assets/cosmog-art.webp";
import cosmoemArt from "../assets/cosmoem-art.webp";
import solgaleoArt from "../assets/solgaleo-art.webp";
import lunalaArt from "../assets/lunala-art.webp";
import nihilegoArt from "../assets/nihilego-art.webp";
import buzzwoleArt from "../assets/buzzwole-art.webp";
import pheromosaArt from "../assets/pheromosa-art.webp";
import xurkitreeArt from "../assets/xurkitree-art.webp";
import celesteelaArt from "../assets/celesteela-art.webp";
import kartanaArt from "../assets/kartana-art.webp";
import guzzlordArt from "../assets/guzzlord-art.webp";
import necrozmaArt from "../assets/necrozma-art.webp";
import magearnaArt from "../assets/magearna-art.webp";
import zeraoraArt from "../assets/zeraora-art.webp";
import marshadowArt from "../assets/marshadow-art.webp";
import grookeyArt from "../assets/grookey-art.webp";
import thwackeyArt from "../assets/thwackey-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  komala: { src: komalaArt, objectPosition: "50% 50%" },
  turtonator: { src: turtonatorArt, objectPosition: "50% 50%" },
  togedemaru: { src: togedemaruArt, objectPosition: "50% 50%" },
  bruxish: { src: bruxishArt, objectPosition: "50% 50%" },
  drampa: { src: drampaArt, objectPosition: "50% 50%" },
  dhelmise: { src: dhelmiseArt, objectPosition: "50% 50%" },
  jangmoo: { src: jangmooArt, objectPosition: "50% 50%" },
  hakamoo: { src: hakamooArt, objectPosition: "50% 50%" },
  kommoo: { src: kommooArt, objectPosition: "50% 50%" },
  tapukoko: { src: tapukokoArt, objectPosition: "50% 50%" },
  tapulele: { src: tapuleleArt, objectPosition: "50% 50%" },
  tapubulu: { src: tapubuluArt, objectPosition: "50% 50%" },
  tapufini: { src: tapufiniArt, objectPosition: "50% 50%" },
  cosmog: { src: cosmogArt, objectPosition: "50% 50%" },
  cosmoem: { src: cosmoemArt, objectPosition: "50% 50%" },
  solgaleo: { src: solgaleoArt, objectPosition: "50% 50%" },
  lunala: { src: lunalaArt, objectPosition: "50% 50%" },
  nihilego: { src: nihilegoArt, objectPosition: "50% 50%" },
  buzzwole: { src: buzzwoleArt, objectPosition: "50% 50%" },
  pheromosa: { src: pheromosaArt, objectPosition: "50% 50%" },
  xurkitree: { src: xurkitreeArt, objectPosition: "50% 50%" },
  celesteela: { src: celesteelaArt, objectPosition: "50% 50%" },
  kartana: { src: kartanaArt, objectPosition: "50% 50%" },
  guzzlord: { src: guzzlordArt, objectPosition: "50% 50%" },
  necrozma: { src: necrozmaArt, objectPosition: "50% 50%" },
  magearna: { src: magearnaArt, objectPosition: "50% 50%" },
  zeraora: { src: zeraoraArt, objectPosition: "50% 50%" },
  marshadow: { src: marshadowArt, objectPosition: "50% 50%" },
  grookey: { src: grookeyArt, objectPosition: "50% 50%" },
  thwackey: { src: thwackeyArt, objectPosition: "50% 50%" },
};
