// VTuberのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import kizunaaiArt from "../assets/kizunaai-art.webp";
import mitoArt from "../assets/mito-art.webp";
import pekoraArt from "../assets/pekora-art.webp";
import houshouArt from "../assets/houshou-art.webp";
import shirakamiArt from "../assets/shirakami-art.webp";
import suiseiArt from "../assets/suisei-art.webp";
import mikoArt from "../assets/miko-art.webp";
import koroneArt from "../assets/korone-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  kizunaai: { src: kizunaaiArt, objectPosition: "50% 50%" },
  mito: { src: mitoArt, objectPosition: "50% 50%" },
  pekora: { src: pekoraArt, objectPosition: "50% 50%" },
  houshou: { src: houshouArt, objectPosition: "50% 50%" },
  shirakami: { src: shirakamiArt, objectPosition: "50% 50%" },
  suisei: { src: suiseiArt, objectPosition: "50% 50%" },
  miko: { src: mikoArt, objectPosition: "50% 50%" },
  korone: { src: koroneArt, objectPosition: "50% 50%" },
};
