// Re:ゼロから始める異世界生活のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import subaruArt from "../assets/subaru-art.webp";
import emiliaArt from "../assets/emilia-art.webp";
import remArt from "../assets/rem-art.webp";
import ramArt from "../assets/ram-art.webp";
import beatriceArt from "../assets/beatrice-art.webp";
import roswaalArt from "../assets/roswaal-art.webp";
import puckArt from "../assets/puck-art.webp";
import echidnaArt from "../assets/echidna-art.webp";
import reinhartArt from "../assets/reinhart-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  subaru: { src: subaruArt, objectPosition: "50% 50%" },
  emilia: { src: emiliaArt, objectPosition: "50% 50%" },
  rem: { src: remArt, objectPosition: "50% 50%" },
  ram: { src: ramArt, objectPosition: "50% 50%" },
  beatrice: { src: beatriceArt, objectPosition: "50% 50%" },
  roswaal: { src: roswaalArt, objectPosition: "50% 50%" },
  puck: { src: puckArt, objectPosition: "50% 50%" },
  echidna: { src: echidnaArt, objectPosition: "50% 50%" },
  reinhart: { src: reinhartArt, objectPosition: "50% 50%" },
};
