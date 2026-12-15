// バッチ44: イタリアン・ブレインロット14枚＋きかんしゃトーマス6枚のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import brtralaleroArt from "../assets/brtralalero-art.webp";
import brbombardiroArt from "../assets/brbombardiro-art.webp";
import brballerinaArt from "../assets/brballerina-art.webp";
import brcappuccinoArt from "../assets/brcappuccino-art.webp";
import brpatapimArt from "../assets/brpatapim-art.webp";
import brbonecaArt from "../assets/brboneca-art.webp";
import brliriliArt from "../assets/brlirili-art.webp";
import brtrippiArt from "../assets/brtrippi-art.webp";
import brfrigoArt from "../assets/brfrigo-art.webp";
import brbombombiniArt from "../assets/brbombombini-art.webp";
import brsigmaArt from "../assets/brsigma-art.webp";
import brgaramArt from "../assets/brgaram-art.webp";
import brorcaleroArt from "../assets/brorcalero-art.webp";
import brtralalitaArt from "../assets/brtralalita-art.webp";
import ttthomasArt from "../assets/ttthomas-art.webp";
import ttedwardArt from "../assets/ttedward-art.webp";
import tthenryArt from "../assets/tthenry-art.webp";
import ttgordonArt from "../assets/ttgordon-art.webp";
import ttjamesArt from "../assets/ttjames-art.webp";
import ttpercyArt from "../assets/ttpercy-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  brtralalero: { src: brtralaleroArt, objectPosition: "50% 50%" },
  brbombardiro: { src: brbombardiroArt, objectPosition: "50% 50%" },
  brballerina: { src: brballerinaArt, objectPosition: "50% 50%" },
  brcappuccino: { src: brcappuccinoArt, objectPosition: "50% 50%" },
  brpatapim: { src: brpatapimArt, objectPosition: "50% 50%" },
  brboneca: { src: brbonecaArt, objectPosition: "50% 50%" },
  brlirili: { src: brliriliArt, objectPosition: "50% 50%" },
  brtrippi: { src: brtrippiArt, objectPosition: "50% 50%" },
  brfrigo: { src: brfrigoArt, objectPosition: "50% 50%" },
  brbombombini: { src: brbombombiniArt, objectPosition: "50% 50%" },
  brsigma: { src: brsigmaArt, objectPosition: "50% 50%" },
  brgaram: { src: brgaramArt, objectPosition: "50% 50%" },
  brorcalero: { src: brorcaleroArt, objectPosition: "50% 50%" },
  brtralalita: { src: brtralalitaArt, objectPosition: "50% 50%" },
  ttthomas: { src: ttthomasArt, objectPosition: "50% 50%" },
  ttedward: { src: ttedwardArt, objectPosition: "50% 50%" },
  tthenry: { src: tthenryArt, objectPosition: "50% 50%" },
  ttgordon: { src: ttgordonArt, objectPosition: "50% 50%" },
  ttjames: { src: ttjamesArt, objectPosition: "50% 50%" },
  ttpercy: { src: ttpercyArt, objectPosition: "50% 50%" },
};
