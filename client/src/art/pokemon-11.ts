// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import deoxysArt from "../assets/deoxys-art.webp";
import turtwigArt from "../assets/turtwig-art.webp";
import grotleArt from "../assets/grotle-art.webp";
import torterraArt from "../assets/torterra-art.webp";
import chimcharArt from "../assets/chimchar-art.webp";
import monfernoArt from "../assets/monferno-art.webp";
import infernapeArt from "../assets/infernape-art.webp";
import piplupArt from "../assets/piplup-art.webp";
import prinplupArt from "../assets/prinplup-art.webp";
import empoleonArt from "../assets/empoleon-art.webp";
import starlyArt from "../assets/starly-art.webp";
import staraviaArt from "../assets/staravia-art.webp";
import staraptorArt from "../assets/staraptor-art.webp";
import bidoofArt from "../assets/bidoof-art.webp";
import bibarelArt from "../assets/bibarel-art.webp";
import kricketotArt from "../assets/kricketot-art.webp";
import kricketuneArt from "../assets/kricketune-art.webp";
import shinxArt from "../assets/shinx-art.webp";
import luxioArt from "../assets/luxio-art.webp";
import luxrayArt from "../assets/luxray-art.webp";
import budewArt from "../assets/budew-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  deoxys: { src: deoxysArt, objectPosition: "50% 50%" },
  turtwig: { src: turtwigArt, objectPosition: "50% 50%" },
  grotle: { src: grotleArt, objectPosition: "50% 50%" },
  torterra: { src: torterraArt, objectPosition: "50% 50%" },
  chimchar: { src: chimcharArt, objectPosition: "50% 50%" },
  monferno: { src: monfernoArt, objectPosition: "50% 50%" },
  infernape: { src: infernapeArt, objectPosition: "50% 50%" },
  piplup: { src: piplupArt, objectPosition: "50% 50%" },
  prinplup: { src: prinplupArt, objectPosition: "50% 50%" },
  empoleon: { src: empoleonArt, objectPosition: "50% 50%" },
  starly: { src: starlyArt, objectPosition: "50% 50%" },
  staravia: { src: staraviaArt, objectPosition: "50% 50%" },
  staraptor: { src: staraptorArt, objectPosition: "50% 50%" },
  bidoof: { src: bidoofArt, objectPosition: "50% 50%" },
  bibarel: { src: bibarelArt, objectPosition: "50% 50%" },
  kricketot: { src: kricketotArt, objectPosition: "50% 50%" },
  kricketune: { src: kricketuneArt, objectPosition: "50% 50%" },
  shinx: { src: shinxArt, objectPosition: "50% 50%" },
  luxio: { src: luxioArt, objectPosition: "50% 50%" },
  luxray: { src: luxrayArt, objectPosition: "50% 50%" },
  budew: { src: budewArt, objectPosition: "50% 50%" },
};
