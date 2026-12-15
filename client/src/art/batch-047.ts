// バッチ47: ぼくのなつやすみ残り14枚＋モンハン6枚のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import bnfatArt from "../assets/bnfat-art.webp";
import bnmeganeArt from "../assets/bnmegane-art.webp";
import bnsaoriArt from "../assets/bnsaori-art.webp";
import bnkenboArt from "../assets/bnkenbo-art.webp";
import bnkenjiiArt from "../assets/bnkenjii-art.webp";
import bnyosanoArt from "../assets/bnyosano-art.webp";
import bnyoshikoArt from "../assets/bnyoshiko-art.webp";
import bnanikiArt from "../assets/bnaniki-art.webp";
import bntakeshiArt from "../assets/bntakeshi-art.webp";
import bnshigeruArt from "../assets/bnshigeru-art.webp";
import bnhikaruArt from "../assets/bnhikaru-art.webp";
import bnyouArt from "../assets/bnyou-art.webp";
import bnsimonArt from "../assets/bnsimon-art.webp";
import mhakamArt from "../assets/mhakam-art.webp";
import mhukamArt from "../assets/mhukam-art.webp";
import mhgmiraosArt from "../assets/mhgmiraos-art.webp";
import mhdaraArt from "../assets/mhdara-art.webp";
import mhgogmaArt from "../assets/mhgogma-art.webp";
import mhostoArt from "../assets/mhosto-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  bnfat: { src: bnfatArt, objectPosition: "50% 50%" },
  bnmegane: { src: bnmeganeArt, objectPosition: "50% 50%" },
  bnsaori: { src: bnsaoriArt, objectPosition: "50% 50%" },
  bnkenbo: { src: bnkenboArt, objectPosition: "50% 50%" },
  bnkenjii: { src: bnkenjiiArt, objectPosition: "50% 50%" },
  bnyosano: { src: bnyosanoArt, objectPosition: "50% 50%" },
  bnyoshiko: { src: bnyoshikoArt, objectPosition: "50% 50%" },
  bnaniki: { src: bnanikiArt, objectPosition: "50% 50%" },
  bntakeshi: { src: bntakeshiArt, objectPosition: "50% 50%" },
  bnshigeru: { src: bnshigeruArt, objectPosition: "50% 50%" },
  bnhikaru: { src: bnhikaruArt, objectPosition: "50% 50%" },
  bnyou: { src: bnyouArt, objectPosition: "50% 50%" },
  bnsimon: { src: bnsimonArt, objectPosition: "50% 50%" },
  mhakam: { src: mhakamArt, objectPosition: "50% 50%" },
  mhukam: { src: mhukamArt, objectPosition: "50% 50%" },
  mhgmiraos: { src: mhgmiraosArt, objectPosition: "50% 50%" },
  mhdara: { src: mhdaraArt, objectPosition: "50% 50%" },
  mhgogma: { src: mhgogmaArt, objectPosition: "50% 50%" },
  mhosto: { src: mhostoArt, objectPosition: "50% 50%" },
};
