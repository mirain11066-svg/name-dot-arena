// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import raichuArt from "../assets/raichu-art.webp";
import pidgeyArt from "../assets/pidgey-art.webp";
import pidgeottoArt from "../assets/pidgeotto-art.webp";
import pidgeotArt from "../assets/pidgeot-art.webp";
import rattataArt from "../assets/rattata-art.webp";
import raticateArt from "../assets/raticate-art.webp";
import caterpieArt from "../assets/caterpie-art.webp";
import metapodArt from "../assets/metapod-art.webp";
import butterfreeArt from "../assets/butterfree-art.webp";
import butterfreeGigantamaxArt from "../assets/butterfree-gigantamax-art.webp";
import spearowArt from "../assets/spearow-art.webp";
import fearowArt from "../assets/fearow-art.webp";
import weedleArt from "../assets/weedle-art.webp";
import kakunaArt from "../assets/kakuna-art.webp";
import beedrillArt from "../assets/beedrill-art.webp";
import ekansArt from "../assets/ekans-art.webp";
import arbokArt from "../assets/arbok-art.webp";
import koffingArt from "../assets/koffing-art.webp";
import weezingArt from "../assets/weezing-art.webp";
import sandshrewArt from "../assets/sandshrew-art.webp";
import sandslashArt from "../assets/sandslash-art.webp";
import nidoranfArt from "../assets/nidoranf-art.webp";
import nidoranmArt from "../assets/nidoranm-art.webp";
import nidorinoArt from "../assets/nidorino-art.webp";
import nidorinaArt from "../assets/nidorina-art.webp";
import nidoqueenArt from "../assets/nidoqueen-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  raichu: { src: raichuArt, objectPosition: "50% 50%" },
  pidgey: { src: pidgeyArt, objectPosition: "50% 50%" },
  pidgeotto: { src: pidgeottoArt, objectPosition: "50% 50%" },
  pidgeot: { src: pidgeotArt, objectPosition: "50% 50%" },
  rattata: { src: rattataArt, objectPosition: "50% 50%" },
  raticate: { src: raticateArt, objectPosition: "50% 50%" },
  caterpie: { src: caterpieArt, objectPosition: "50% 50%" },
  metapod: { src: metapodArt, objectPosition: "50% 50%" },
  butterfree: { src: butterfreeArt, objectPosition: "50% 50%" },
  "butterfree-gigantamax": { src: butterfreeGigantamaxArt, objectPosition: "50% 50%" },
  spearow: { src: spearowArt, objectPosition: "50% 50%" },
  fearow: { src: fearowArt, objectPosition: "50% 50%" },
  weedle: { src: weedleArt, objectPosition: "50% 50%" },
  kakuna: { src: kakunaArt, objectPosition: "50% 50%" },
  beedrill: { src: beedrillArt, objectPosition: "50% 50%" },
  ekans: { src: ekansArt, objectPosition: "50% 50%" },
  arbok: { src: arbokArt, objectPosition: "50% 50%" },
  koffing: { src: koffingArt, objectPosition: "50% 50%" },
  weezing: { src: weezingArt, objectPosition: "50% 50%" },
  sandshrew: { src: sandshrewArt, objectPosition: "50% 50%" },
  sandslash: { src: sandslashArt, objectPosition: "50% 50%" },
  nidoranf: { src: nidoranfArt, objectPosition: "50% 50%" },
  nidoranm: { src: nidoranmArt, objectPosition: "50% 50%" },
  nidorino: { src: nidorinoArt, objectPosition: "50% 50%" },
  nidorina: { src: nidorinaArt, objectPosition: "50% 50%" },
  nidoqueen: { src: nidoqueenArt, objectPosition: "50% 50%" },
};
