// バッチ52で政子として追加済みのため飛ばし）＋たまごっち19枚のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import gottadashiArt from "../assets/gottadashi-art.webp";
import tgmameArt from "../assets/tgmame-art.webp";
import tgmemeArt from "../assets/tgmeme-art.webp";
import tgkuchiArt from "../assets/tgkuchi-art.webp";
import tgflowerArt from "../assets/tgflower-art.webp";
import tggozaruArt from "../assets/tggozaru-art.webp";
import tgmimiArt from "../assets/tgmimi-art.webp";
import tgichigoArt from "../assets/tgichigo-art.webp";
import tglovelyArt from "../assets/tglovely-art.webp";
import tgmelodyArt from "../assets/tgmelody-art.webp";
import tgyumemiArt from "../assets/tgyumemi-art.webp";
import tgkirariArt from "../assets/tgkirari-art.webp";
import tgmoririArt from "../assets/tgmoriri-art.webp";
import tgkuromameArt from "../assets/tgkuromame-art.webp";
import tgchamameArt from "../assets/tgchamame-art.webp";
import tgshimashimaArt from "../assets/tgshimashima-art.webp";
import tgmakikoArt from "../assets/tgmakiko-art.webp";
import tgspacyArt from "../assets/tgspacy-art.webp";
import tghimespeArt from "../assets/tghimespe-art.webp";
import tgmiraiArt from "../assets/tgmirai-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  gottadashi: { src: gottadashiArt, objectPosition: "50% 50%" },
  tgmame: { src: tgmameArt, objectPosition: "50% 50%" },
  tgmeme: { src: tgmemeArt, objectPosition: "50% 50%" },
  tgkuchi: { src: tgkuchiArt, objectPosition: "50% 50%" },
  tgflower: { src: tgflowerArt, objectPosition: "50% 50%" },
  tggozaru: { src: tggozaruArt, objectPosition: "50% 50%" },
  tgmimi: { src: tgmimiArt, objectPosition: "50% 50%" },
  tgichigo: { src: tgichigoArt, objectPosition: "50% 50%" },
  tglovely: { src: tglovelyArt, objectPosition: "50% 50%" },
  tgmelody: { src: tgmelodyArt, objectPosition: "50% 50%" },
  tgyumemi: { src: tgyumemiArt, objectPosition: "50% 50%" },
  tgkirari: { src: tgkirariArt, objectPosition: "50% 50%" },
  tgmoriri: { src: tgmoririArt, objectPosition: "50% 50%" },
  tgkuromame: { src: tgkuromameArt, objectPosition: "50% 50%" },
  tgchamame: { src: tgchamameArt, objectPosition: "50% 50%" },
  tgshimashima: { src: tgshimashimaArt, objectPosition: "50% 50%" },
  tgmakiko: { src: tgmakikoArt, objectPosition: "50% 50%" },
  tgspacy: { src: tgspacyArt, objectPosition: "50% 50%" },
  tghimespe: { src: tghimespeArt, objectPosition: "50% 50%" },
  tgmirai: { src: tgmiraiArt, objectPosition: "50% 50%" },
};
