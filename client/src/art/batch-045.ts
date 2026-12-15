// バッチ45: きかんしゃトーマス残り14枚＋おさるのジョージ6枚のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import tttobyArt from "../assets/tttoby-art.webp";
import ttduckArt from "../assets/ttduck-art.webp";
import ttdonaldArt from "../assets/ttdonald-art.webp";
import ttdouglasArt from "../assets/ttdouglas-art.webp";
import ttoliverArt from "../assets/ttoliver-art.webp";
import ttemilyArt from "../assets/ttemily-art.webp";
import tthiroArt from "../assets/tthiro-art.webp";
import ttspencerArt from "../assets/ttspencer-art.webp";
import ttdieselArt from "../assets/ttdiesel-art.webp";
import ttbocoArt from "../assets/ttboco-art.webp";
import ttdaisyArt from "../assets/ttdaisy-art.webp";
import ttbillArt from "../assets/ttbill-art.webp";
import ttbenArt from "../assets/ttben-art.webp";
import ttrebeccaArt from "../assets/ttrebecca-art.webp";
import cgyellowhatArt from "../assets/cgyellowhat-art.webp";
import cgdoormanArt from "../assets/cgdoorman-art.webp";
import cgwisemanArt from "../assets/cgwiseman-art.webp";
import cgpisghettiArt from "../assets/cgpisghetti-art.webp";
import cggnocchiArt from "../assets/cggnocchi-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  tttoby: { src: tttobyArt, objectPosition: "50% 50%" },
  ttduck: { src: ttduckArt, objectPosition: "50% 50%" },
  ttdonald: { src: ttdonaldArt, objectPosition: "50% 50%" },
  ttdouglas: { src: ttdouglasArt, objectPosition: "50% 50%" },
  ttoliver: { src: ttoliverArt, objectPosition: "50% 50%" },
  ttemily: { src: ttemilyArt, objectPosition: "50% 50%" },
  tthiro: { src: tthiroArt, objectPosition: "50% 50%" },
  ttspencer: { src: ttspencerArt, objectPosition: "72% 50%" },
  ttdiesel: { src: ttdieselArt, objectPosition: "50% 50%" },
  ttboco: { src: ttbocoArt, objectPosition: "50% 50%" },
  ttdaisy: { src: ttdaisyArt, objectPosition: "50% 50%" },
  ttbill: { src: ttbillArt, objectPosition: "50% 50%" },
  ttben: { src: ttbenArt, objectPosition: "50% 50%" },
  ttrebecca: { src: ttrebeccaArt, objectPosition: "50% 50%" },
  cgyellowhat: { src: cgyellowhatArt, objectPosition: "50% 50%" },
  cgdoorman: { src: cgdoormanArt, objectPosition: "50% 50%" },
  cgwiseman: { src: cgwisemanArt, objectPosition: "50% 50%" },
  cgpisghetti: { src: cgpisghettiArt, objectPosition: "50% 50%" },
  cggnocchi: { src: cggnocchiArt, objectPosition: "50% 50%" },
};
