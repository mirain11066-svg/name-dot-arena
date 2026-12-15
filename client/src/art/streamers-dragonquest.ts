// 有名配信者残り + ドラクエ batchのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import ytshibataArt from "../assets/ytshibata-art.webp";
import ytcomdotArt from "../assets/ytcomdot-art.webp";
import ytheiseiArt from "../assets/ytheisei-art.webp";
import ytskypeaceArt from "../assets/ytskypeace-art.webp";
import ytpockyArt from "../assets/ytpocky-art.webp";
import ytshakaArt from "../assets/ytshaka-art.webp";
import ytsutanmiArt from "../assets/ytsutanmi-art.webp";
import ytyoshinamaArt from "../assets/ytyoshinama-art.webp";
import ytrassyaArt from "../assets/ytrassya-art.webp";
import ytmyakoArt from "../assets/ytmyako-art.webp";
import dqhanamakiArt from "../assets/dqhanamaki-art.webp";
import dqmomonjaArt from "../assets/dqmomonja-art.webp";
import dqguntaiArt from "../assets/dqguntai-art.webp";
import dqnasubiArt from "../assets/dqnasubi-art.webp";
import dqgaikotsuArt from "../assets/dqgaikotsu-art.webp";
import dqcatliberioArt from "../assets/dqcatliberio-art.webp";
import dqbedlarArt from "../assets/dqbedlar-art.webp";
import dqorenArt from "../assets/dqoren-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  ytshibata: { src: ytshibataArt, objectPosition: "50% 50%" },
  ytcomdot: { src: ytcomdotArt, objectPosition: "50% 50%" },
  ytheisei: { src: ytheiseiArt, objectPosition: "50% 50%" },
  ytskypeace: { src: ytskypeaceArt, objectPosition: "50% 50%" },
  ytpocky: { src: ytpockyArt, objectPosition: "50% 50%" },
  ytshaka: { src: ytshakaArt, objectPosition: "50% 50%" },
  ytsutanmi: { src: ytsutanmiArt, objectPosition: "50% 50%" },
  ytyoshinama: { src: ytyoshinamaArt, objectPosition: "50% 50%" },
  ytrassya: { src: ytrassyaArt, objectPosition: "50% 50%" },
  ytmyako: { src: ytmyakoArt, objectPosition: "50% 50%" },
  dqhanamaki: { src: dqhanamakiArt, objectPosition: "50% 50%" },
  dqmomonja: { src: dqmomonjaArt, objectPosition: "50% 50%" },
  dqguntai: { src: dqguntaiArt, objectPosition: "50% 50%" },
  dqnasubi: { src: dqnasubiArt, objectPosition: "50% 50%" },
  dqgaikotsu: { src: dqgaikotsuArt, objectPosition: "50% 50%" },
  dqcatliberio: { src: dqcatliberioArt, objectPosition: "50% 50%" },
  dqbedlar: { src: dqbedlarArt, objectPosition: "50% 50%" },
  dqoren: { src: dqorenArt, objectPosition: "50% 50%" },
};
