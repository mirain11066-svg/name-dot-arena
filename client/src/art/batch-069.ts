// バッチ69: ツイステ残り4（教師・サム）＋パックマンシリーズ16。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import twcrewelArt from "../assets/twcrewel-art.webp";
import twtreinArt from "../assets/twtrein-art.webp";
import twvargasArt from "../assets/twvargas-art.webp";
import twsamArt from "../assets/twsam-art.webp";
import pmpacmanArt from "../assets/pmpacman-art.webp";
import pmmspacArt from "../assets/pmmspac-art.webp";
import pmpacjrArt from "../assets/pmpacjr-art.webp";
import pmbabypacArt from "../assets/pmbabypac-art.webp";
import pmblinkyArt from "../assets/pmblinky-art.webp";
import pmpinkyArt from "../assets/pmpinky-art.webp";
import pminkyArt from "../assets/pminky-art.webp";
import pmclydeArt from "../assets/pmclyde-art.webp";
import pmsueArt from "../assets/pmsue-art.webp";
import pmfunkyArt from "../assets/pmfunky-art.webp";
import pmspunkyArt from "../assets/pmspunky-art.webp";
import pmbrpacArt from "../assets/pmbrpac-art.webp";
import pmpacdevilArt from "../assets/pmpacdevil-art.webp";
import pmpacmomArt from "../assets/pmpacmom-art.webp";
import pmtocmanArt from "../assets/pmtocman-art.webp";
import pmgalaxianArt from "../assets/pmgalaxian-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  twcrewel: { src: twcrewelArt, objectPosition: "50% 50%" },
  twtrein: { src: twtreinArt, objectPosition: "50% 50%" },
  twvargas: { src: twvargasArt, objectPosition: "50% 50%" },
  twsam: { src: twsamArt, objectPosition: "50% 50%" },
  pmpacman: { src: pmpacmanArt, objectPosition: "50% 50%" },
  pmmspac: { src: pmmspacArt, objectPosition: "50% 50%" },
  pmpacjr: { src: pmpacjrArt, objectPosition: "50% 50%" },
  pmbabypac: { src: pmbabypacArt, objectPosition: "50% 50%" },
  pmblinky: { src: pmblinkyArt, objectPosition: "50% 50%" },
  pmpinky: { src: pmpinkyArt, objectPosition: "50% 50%" },
  pminky: { src: pminkyArt, objectPosition: "50% 50%" },
  pmclyde: { src: pmclydeArt, objectPosition: "50% 50%" },
  pmsue: { src: pmsueArt, objectPosition: "50% 50%" },
  pmfunky: { src: pmfunkyArt, objectPosition: "50% 50%" },
  pmspunky: { src: pmspunkyArt, objectPosition: "50% 50%" },
  pmbrpac: { src: pmbrpacArt, objectPosition: "50% 50%" },
  pmpacdevil: { src: pmpacdevilArt, objectPosition: "50% 50%" },
  pmpacmom: { src: pmpacmomArt, objectPosition: "50% 50%" },
  pmtocman: { src: pmtocmanArt, objectPosition: "50% 50%" },
  pmgalaxian: { src: pmgalaxianArt, objectPosition: "50% 50%" },
};
