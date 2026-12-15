// 名探偵コナンのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import conanArt from "../assets/conan-art.webp";
import shinichiArt from "../assets/shinichi-art.webp";
import moriranArt from "../assets/moriran-art.webp";
import kogoroArt from "../assets/kogoro-art.webp";
import haibaraArt from "../assets/haibara-art.webp";
import agasaArt from "../assets/agasa-art.webp";
import heijiArt from "../assets/heiji-art.webp";
import kazuhaArt from "../assets/kazuha-art.webp";
import kaitokidArt from "../assets/kaitokid-art.webp";
import amuroArt from "../assets/amuro-art.webp";
import akaiArt from "../assets/akai-art.webp";
import seraArt from "../assets/sera-art.webp";
import sonokoArt from "../assets/sonoko-art.webp";
import ginArt from "../assets/gin-art.webp";
import vermouthArt from "../assets/vermouth-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  conan: { src: conanArt, objectPosition: "50% 50%" },
  shinichi: { src: shinichiArt, objectPosition: "50% 50%" },
  moriran: { src: moriranArt, objectPosition: "50% 50%" },
  kogoro: { src: kogoroArt, objectPosition: "50% 50%" },
  haibara: { src: haibaraArt, objectPosition: "50% 50%" },
  agasa: { src: agasaArt, objectPosition: "50% 50%" },
  heiji: { src: heijiArt, objectPosition: "50% 50%" },
  kazuha: { src: kazuhaArt, objectPosition: "50% 50%" },
  kaitokid: { src: kaitokidArt, objectPosition: "50% 50%" },
  amuro: { src: amuroArt, objectPosition: "50% 50%" },
  akai: { src: akaiArt, objectPosition: "50% 50%" },
  sera: { src: seraArt, objectPosition: "50% 50%" },
  sonoko: { src: sonokoArt, objectPosition: "50% 50%" },
  gin: { src: ginArt, objectPosition: "50% 50%" },
  vermouth: { src: vermouthArt, objectPosition: "50% 50%" },
};
