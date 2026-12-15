// モンスターハンターのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import rathalosArt from "../assets/rathalos-art.webp";
import rathianArt from "../assets/rathian-art.webp";
import tigrexArt from "../assets/tigrex-art.webp";
import nargacugaArt from "../assets/nargacuga-art.webp";
import zinogreArt from "../assets/zinogre-art.webp";
import fatalisArt from "../assets/fatalis-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  rathalos: { src: rathalosArt, objectPosition: "50% 50%" },
  rathian: { src: rathianArt, objectPosition: "50% 50%" },
  tigrex: { src: tigrexArt, objectPosition: "50% 50%" },
  nargacuga: { src: nargacugaArt, objectPosition: "50% 50%" },
  zinogre: { src: zinogreArt, objectPosition: "50% 50%" },
  fatalis: { src: fatalisArt, objectPosition: "50% 50%" },
};
