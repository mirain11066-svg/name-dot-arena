// バッチ38: DBD残り12枚＋ブロスタ8枚のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import dbdshapeArt from "../assets/dbdshape-art.webp";
import dbdcannibalArt from "../assets/dbdcannibal-art.webp";
import dbdnightmareArt from "../assets/dbdnightmare-art.webp";
import dbdpigArt from "../assets/dbdpig-art.webp";
import dbdclownArt from "../assets/dbdclown-art.webp";
import dbdspiritArt from "../assets/dbdspirit-art.webp";
import dbdlegionArt from "../assets/dbdlegion-art.webp";
import dbdplagueArt from "../assets/dbdplague-art.webp";
import dbdghostfaceArt from "../assets/dbdghostface-art.webp";
import dbddemogorgonArt from "../assets/dbddemogorgon-art.webp";
import dbdoniArt from "../assets/dbdoni-art.webp";
import dbddeathslingerArt from "../assets/dbddeathslinger-art.webp";
import bsshellyArt from "../assets/bsshelly-art.webp";
import bscoltArt from "../assets/bscolt-art.webp";
import bsbullArt from "../assets/bsbull-art.webp";
import bsbrockArt from "../assets/bsbrock-art.webp";
import bsricoArt from "../assets/bsrico-art.webp";
import bsspikeArt from "../assets/bsspike-art.webp";
import bscrowArt from "../assets/bscrow-art.webp";
import bsleonArt from "../assets/bsleon-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  dbdshape: { src: dbdshapeArt, objectPosition: "50% 50%" },
  dbdcannibal: { src: dbdcannibalArt, objectPosition: "50% 50%" },
  dbdnightmare: { src: dbdnightmareArt, objectPosition: "50% 50%" },
  dbdpig: { src: dbdpigArt, objectPosition: "50% 50%" },
  dbdclown: { src: dbdclownArt, objectPosition: "50% 50%" },
  dbdspirit: { src: dbdspiritArt, objectPosition: "50% 50%" },
  dbdlegion: { src: dbdlegionArt, objectPosition: "50% 50%" },
  dbdplague: { src: dbdplagueArt, objectPosition: "50% 50%" },
  dbdghostface: { src: dbdghostfaceArt, objectPosition: "50% 50%" },
  dbddemogorgon: { src: dbddemogorgonArt, objectPosition: "50% 50%" },
  dbdoni: { src: dbdoniArt, objectPosition: "50% 50%" },
  dbddeathslinger: { src: dbddeathslingerArt, objectPosition: "50% 50%" },
  bsshelly: { src: bsshellyArt, objectPosition: "50% 50%" },
  bscolt: { src: bscoltArt, objectPosition: "50% 50%" },
  bsbull: { src: bsbullArt, objectPosition: "50% 50%" },
  bsbrock: { src: bsbrockArt, objectPosition: "50% 50%" },
  bsrico: { src: bsricoArt, objectPosition: "50% 50%" },
  bsspike: { src: bsspikeArt, objectPosition: "50% 50%" },
  bscrow: { src: bscrowArt, objectPosition: "50% 50%" },
  bsleon: { src: bsleonArt, objectPosition: "50% 50%" },
};
