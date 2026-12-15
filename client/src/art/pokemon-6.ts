// ポケモン・固定カードのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import treeckoArt from "../assets/treecko-art.webp";
import grovyleArt from "../assets/grovyle-art.webp";
import sceptileArt from "../assets/sceptile-art.webp";
import torchicArt from "../assets/torchic-art.webp";
import combuskenArt from "../assets/combusken-art.webp";
import blazikenArt from "../assets/blaziken-art.webp";
import mudkipArt from "../assets/mudkip-art.webp";
import marshtompArt from "../assets/marshtomp-art.webp";
import swampertArt from "../assets/swampert-art.webp";
import poochyenaArt from "../assets/poochyena-art.webp";
import mightyenaArt from "../assets/mightyena-art.webp";
import zigzagoonArt from "../assets/zigzagoon-art.webp";
import linooneArt from "../assets/linoone-art.webp";
import gzigzagoonArt from "../assets/gzigzagoon-art.webp";
import glinooneArt from "../assets/glinoone-art.webp";
import obstagoonArt from "../assets/obstagoon-art.webp";
import wurmpleArt from "../assets/wurmple-art.webp";
import silcoonArt from "../assets/silcoon-art.webp";
import beautiflyArt from "../assets/beautifly-art.webp";
import cascoonArt from "../assets/cascoon-art.webp";
import dustoxArt from "../assets/dustox-art.webp";
import lotadArt from "../assets/lotad-art.webp";
import lombreArt from "../assets/lombre-art.webp";
import ludicoloArt from "../assets/ludicolo-art.webp";
import seedotArt from "../assets/seedot-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  treecko: { src: treeckoArt, objectPosition: "50% 50%" },
  grovyle: { src: grovyleArt, objectPosition: "50% 50%" },
  sceptile: { src: sceptileArt, objectPosition: "50% 50%" },
  torchic: { src: torchicArt, objectPosition: "50% 50%" },
  combusken: { src: combuskenArt, objectPosition: "50% 50%" },
  blaziken: { src: blazikenArt, objectPosition: "50% 50%" },
  mudkip: { src: mudkipArt, objectPosition: "50% 50%" },
  marshtomp: { src: marshtompArt, objectPosition: "50% 50%" },
  swampert: { src: swampertArt, objectPosition: "50% 50%" },
  poochyena: { src: poochyenaArt, objectPosition: "50% 50%" },
  mightyena: { src: mightyenaArt, objectPosition: "50% 50%" },
  zigzagoon: { src: zigzagoonArt, objectPosition: "50% 50%" },
  linoone: { src: linooneArt, objectPosition: "50% 50%" },
  gzigzagoon: { src: gzigzagoonArt, objectPosition: "50% 50%" },
  glinoone: { src: glinooneArt, objectPosition: "50% 50%" },
  obstagoon: { src: obstagoonArt, objectPosition: "50% 50%" },
  wurmple: { src: wurmpleArt, objectPosition: "50% 50%" },
  silcoon: { src: silcoonArt, objectPosition: "50% 50%" },
  beautifly: { src: beautiflyArt, objectPosition: "50% 50%" },
  cascoon: { src: cascoonArt, objectPosition: "50% 50%" },
  dustox: { src: dustoxArt, objectPosition: "50% 50%" },
  lotad: { src: lotadArt, objectPosition: "50% 50%" },
  lombre: { src: lombreArt, objectPosition: "50% 50%" },
  ludicolo: { src: ludicoloArt, objectPosition: "50% 50%" },
  seedot: { src: seedotArt, objectPosition: "50% 50%" },
};
