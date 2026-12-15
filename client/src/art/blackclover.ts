// ブラッククローバーのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import yunoArt from "../assets/yuno-art.webp";
import noelleArt from "../assets/noelle-art.webp";
import yamiArt from "../assets/yami-art.webp";
import vangeanceArt from "../assets/vangeance-art.webp";
import juliusArt from "../assets/julius-art.webp";
import magnaArt from "../assets/magna-art.webp";
import luckbcArt from "../assets/luckbc-art.webp";
import finralArt from "../assets/finral-art.webp";
import vanessaArt from "../assets/vanessa-art.webp";
import charmyArt from "../assets/charmy-art.webp";
import gaucheArt from "../assets/gauche-art.webp";
import gordonArt from "../assets/gordon-art.webp";
import zoraArt from "../assets/zora-art.webp";
import mimosaArt from "../assets/mimosa-art.webp";
import astaArt from "../assets/asta-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  yuno: { src: yunoArt, objectPosition: "50% 50%" },
  noelle: { src: noelleArt, objectPosition: "50% 50%" },
  yami: { src: yamiArt, objectPosition: "50% 50%" },
  vangeance: { src: vangeanceArt, objectPosition: "50% 50%" },
  julius: { src: juliusArt, objectPosition: "50% 50%" },
  magna: { src: magnaArt, objectPosition: "50% 50%" },
  luckbc: { src: luckbcArt, objectPosition: "50% 50%" },
  finral: { src: finralArt, objectPosition: "50% 50%" },
  vanessa: { src: vanessaArt, objectPosition: "50% 50%" },
  charmy: { src: charmyArt, objectPosition: "50% 50%" },
  gauche: { src: gaucheArt, objectPosition: "50% 50%" },
  gordon: { src: gordonArt, objectPosition: "50% 50%" },
  zora: { src: zoraArt, objectPosition: "50% 50%" },
  mimosa: { src: mimosaArt, objectPosition: "50% 50%" },
  asta: { src: astaArt, objectPosition: "50% 50%" },
};
