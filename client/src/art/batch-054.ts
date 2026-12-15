// バッチ54: ドンキーコングシリーズ18枚（ドンキーコング・のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import dkdixieArt from "../assets/dkdixie-art.webp";
import dkcrankyArt from "../assets/dkcranky-art.webp";
import dkfunkyArt from "../assets/dkfunky-art.webp";
import dkkiddyArt from "../assets/dkkiddy-art.webp";
import dkchunkyArt from "../assets/dkchunky-art.webp";
import dktinyArt from "../assets/dktiny-art.webp";
import dklankyArt from "../assets/dklanky-art.webp";
import dkkroolArt from "../assets/dkkrool-art.webp";
import dkqueenbArt from "../assets/dkqueenb-art.webp";
import dkkrushaArt from "../assets/dkkrusha-art.webp";
import dkkaptainArt from "../assets/dkkaptain-art.webp";
import dkbaronArt from "../assets/dkbaron-art.webp";
import dkcandyArt from "../assets/dkcandy-art.webp";
import dkswankyArt from "../assets/dkswanky-art.webp";
import dksquitterArt from "../assets/dksquitter-art.webp";
import dkrambiArt from "../assets/dkrambi-art.webp";
import dkexpressoArt from "../assets/dkexpresso-art.webp";
import dksquawksArt from "../assets/dksquawks-art.webp";
import gdamuroArt from "../assets/gdamuro-art.webp";
import gdcharArt from "../assets/gdchar-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  dkdixie: { src: dkdixieArt, objectPosition: "50% 50%" },
  dkcranky: { src: dkcrankyArt, objectPosition: "50% 50%" },
  dkfunky: { src: dkfunkyArt, objectPosition: "50% 50%" },
  dkkiddy: { src: dkkiddyArt, objectPosition: "50% 50%" },
  dkchunky: { src: dkchunkyArt, objectPosition: "50% 50%" },
  dktiny: { src: dktinyArt, objectPosition: "50% 50%" },
  dklanky: { src: dklankyArt, objectPosition: "50% 50%" },
  dkkrool: { src: dkkroolArt, objectPosition: "50% 50%" },
  dkqueenb: { src: dkqueenbArt, objectPosition: "50% 50%" },
  dkkrusha: { src: dkkrushaArt, objectPosition: "50% 50%" },
  dkkaptain: { src: dkkaptainArt, objectPosition: "50% 50%" },
  dkbaron: { src: dkbaronArt, objectPosition: "50% 50%" },
  dkcandy: { src: dkcandyArt, objectPosition: "50% 50%" },
  dkswanky: { src: dkswankyArt, objectPosition: "50% 50%" },
  dksquitter: { src: dksquitterArt, objectPosition: "50% 50%" },
  dkrambi: { src: dkrambiArt, objectPosition: "50% 50%" },
  dkexpresso: { src: dkexpressoArt, objectPosition: "50% 50%" },
  dksquawks: { src: dksquawksArt, objectPosition: "50% 50%" },
  gdamuro: { src: gdamuroArt, objectPosition: "50% 50%" },
  gdchar: { src: gdcharArt, objectPosition: "50% 50%" },
};
