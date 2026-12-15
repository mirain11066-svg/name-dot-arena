// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import mizoguchiArt from "../assets/mizoguchi-art.webp";
import yajuArt from "../assets/yaju-art.webp";
import cranidosArt from "../assets/cranidos-art.webp";
import rampardosArt from "../assets/rampardos-art.webp";
import shieldonArt from "../assets/shieldon-art.webp";
import bastiodonArt from "../assets/bastiodon-art.webp";
import burmyArt from "../assets/burmy-art.webp";
import wormadamArt from "../assets/wormadam-art.webp";
import mothimArt from "../assets/mothim-art.webp";
import combeeArt from "../assets/combee-art.webp";
import vespiquenArt from "../assets/vespiquen-art.webp";
import pachirisuArt from "../assets/pachirisu-art.webp";
import buizelArt from "../assets/buizel-art.webp";
import floatzelArt from "../assets/floatzel-art.webp";
import cherubiArt from "../assets/cherubi-art.webp";
import cherrimArt from "../assets/cherrim-art.webp";
import shellosArt from "../assets/shellos-art.webp";
import gastrodonArt from "../assets/gastrodon-art.webp";
import drifloonArt from "../assets/drifloon-art.webp";
import drifblimArt from "../assets/drifblim-art.webp";
import bunearyArt from "../assets/buneary-art.webp";
import lopunnyArt from "../assets/lopunny-art.webp";
import glameowArt from "../assets/glameow-art.webp";
import puruglyArt from "../assets/purugly-art.webp";
import chinglingArt from "../assets/chingling-art.webp";
import stunkyArt from "../assets/stunky-art.webp";
import skuntankArt from "../assets/skuntank-art.webp";
import bronzorArt from "../assets/bronzor-art.webp";
import bronzongArt from "../assets/bronzong-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  mizoguchi: { src: mizoguchiArt, objectPosition: "50% 50%" },
  yaju: { src: yajuArt, objectPosition: "50% 50%" },
  cranidos: { src: cranidosArt, objectPosition: "50% 50%" },
  rampardos: { src: rampardosArt, objectPosition: "50% 50%" },
  shieldon: { src: shieldonArt, objectPosition: "50% 50%" },
  bastiodon: { src: bastiodonArt, objectPosition: "50% 50%" },
  burmy: { src: burmyArt, objectPosition: "50% 50%" },
  wormadam: { src: wormadamArt, objectPosition: "50% 50%" },
  mothim: { src: mothimArt, objectPosition: "50% 50%" },
  combee: { src: combeeArt, objectPosition: "50% 50%" },
  vespiquen: { src: vespiquenArt, objectPosition: "50% 50%" },
  pachirisu: { src: pachirisuArt, objectPosition: "50% 50%" },
  buizel: { src: buizelArt, objectPosition: "50% 50%" },
  floatzel: { src: floatzelArt, objectPosition: "50% 50%" },
  cherubi: { src: cherubiArt, objectPosition: "50% 50%" },
  cherrim: { src: cherrimArt, objectPosition: "50% 50%" },
  shellos: { src: shellosArt, objectPosition: "50% 50%" },
  gastrodon: { src: gastrodonArt, objectPosition: "50% 50%" },
  drifloon: { src: drifloonArt, objectPosition: "50% 50%" },
  drifblim: { src: drifblimArt, objectPosition: "50% 50%" },
  buneary: { src: bunearyArt, objectPosition: "50% 50%" },
  lopunny: { src: lopunnyArt, objectPosition: "50% 50%" },
  glameow: { src: glameowArt, objectPosition: "50% 50%" },
  purugly: { src: puruglyArt, objectPosition: "50% 50%" },
  chingling: { src: chinglingArt, objectPosition: "50% 50%" },
  stunky: { src: stunkyArt, objectPosition: "50% 50%" },
  skuntank: { src: skuntankArt, objectPosition: "50% 50%" },
  bronzor: { src: bronzorArt, objectPosition: "50% 50%" },
  bronzong: { src: bronzongArt, objectPosition: "50% 50%" },
};
