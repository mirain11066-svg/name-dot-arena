// 薬屋のひとりごとのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import maomaoArt from "../assets/maomao-art.webp";
import jinshiArt from "../assets/jinshi-art.webp";
import gaoshunArt from "../assets/gaoshun-art.webp";
import gyokuyouArt from "../assets/gyokuyou-art.webp";
import rifaArt from "../assets/rifa-art.webp";
import shaoranArt from "../assets/shaoran-art.webp";
import rihakuArt from "../assets/rihaku-art.webp";
import rouranArt from "../assets/rouran-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  maomao: { src: maomaoArt, objectPosition: "50% 50%" },
  jinshi: { src: jinshiArt, objectPosition: "50% 50%" },
  gaoshun: { src: gaoshunArt, objectPosition: "50% 50%" },
  gyokuyou: { src: gyokuyouArt, objectPosition: "50% 50%" },
  rifa: { src: rifaArt, objectPosition: "50% 50%" },
  shaoran: { src: shaoranArt, objectPosition: "50% 50%" },
  rihaku: { src: rihakuArt, objectPosition: "50% 50%" },
  rouran: { src: rouranArt, objectPosition: "50% 50%" },
};
