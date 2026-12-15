// ちいかわのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import chiikawaArt from "../assets/chiikawa-art.webp";
import hachiwareArt from "../assets/hachiware-art.webp";
import usagiArt from "../assets/usagi-art.webp";
import momongaArt from "../assets/momonga-art.webp";
import kurimanjuArt from "../assets/kurimanju-art.webp";
import shisaArt from "../assets/shisa-art.webp";
import rakkoArt from "../assets/rakko-art.webp";
import furuhonyaArt from "../assets/furuhonya-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  chiikawa: { src: chiikawaArt, objectPosition: "50% 50%" },
  hachiware: { src: hachiwareArt, objectPosition: "50% 50%" },
  usagi: { src: usagiArt, objectPosition: "50% 50%" },
  momonga: { src: momongaArt, objectPosition: "50% 50%" },
  kurimanju: { src: kurimanjuArt, objectPosition: "50% 50%" },
  shisa: { src: shisaArt, objectPosition: "50% 50%" },
  rakko: { src: rakkoArt, objectPosition: "50% 50%" },
  furuhonya: { src: furuhonyaArt, objectPosition: "50% 50%" },
};
