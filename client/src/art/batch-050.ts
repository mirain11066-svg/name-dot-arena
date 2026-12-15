// バッチ50: 白猫プロジェクト残り20枚のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import snsayaArt from "../assets/snsaya-art.webp";
import snjinArt from "../assets/snjin-art.webp";
import snixiaArt from "../assets/snixia-art.webp";
import snkurokaArt from "../assets/snkuroka-art.webp";
import snsierraArt from "../assets/snsierra-art.webp";
import sntinaArt from "../assets/sntina-art.webp";
import snrousheArt from "../assets/snroushe-art.webp";
import sncharlotteArt from "../assets/sncharlotte-art.webp";
import snjudaArt from "../assets/snjuda-art.webp";
import snaishaArt from "../assets/snaisha-art.webp";
import snsetsunaArt from "../assets/snsetsuna-art.webp";
import sntowaArt from "../assets/sntowa-art.webp";
import snlucaArt from "../assets/snluca-art.webp";
import snrainArt from "../assets/snrain-art.webp";
import snnoahArt from "../assets/snnoah-art.webp";
import sndylanArt from "../assets/sndylan-art.webp";
import snyonaArt from "../assets/snyona-art.webp";
import snkiaraArt from "../assets/snkiara-art.webp";
import snrirutetArt from "../assets/snrirutet-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  snsaya: { src: snsayaArt, objectPosition: "50% 50%" },
  snjin: { src: snjinArt, objectPosition: "50% 50%" },
  snixia: { src: snixiaArt, objectPosition: "50% 50%" },
  snkuroka: { src: snkurokaArt, objectPosition: "50% 50%" },
  snsierra: { src: snsierraArt, objectPosition: "50% 50%" },
  sntina: { src: sntinaArt, objectPosition: "50% 50%" },
  snroushe: { src: snrousheArt, objectPosition: "50% 50%" },
  sncharlotte: { src: sncharlotteArt, objectPosition: "50% 50%" },
  snjuda: { src: snjudaArt, objectPosition: "50% 50%" },
  snaisha: { src: snaishaArt, objectPosition: "50% 50%" },
  snsetsuna: { src: snsetsunaArt, objectPosition: "50% 50%" },
  sntowa: { src: sntowaArt, objectPosition: "50% 50%" },
  snluca: { src: snlucaArt, objectPosition: "50% 50%" },
  snrain: { src: snrainArt, objectPosition: "50% 50%" },
  snnoah: { src: snnoahArt, objectPosition: "50% 50%" },
  sndylan: { src: sndylanArt, objectPosition: "50% 50%" },
  snyona: { src: snyonaArt, objectPosition: "50% 50%" },
  snkiara: { src: snkiaraArt, objectPosition: "50% 50%" },
  snrirutet: { src: snrirutetArt, objectPosition: "50% 50%" },
};
