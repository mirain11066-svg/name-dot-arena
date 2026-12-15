// ワンパンマンのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import genosArt from "../assets/genos-art.webp";
import kingArt from "../assets/king-art.webp";
import garouArt from "../assets/garou-art.webp";
import tatsumakiArt from "../assets/tatsumaki-art.webp";
import fubukiArt from "../assets/fubuki-art.webp";
import mumenArt from "../assets/mumen-art.webp";
import bangArt from "../assets/bang-art.webp";
import atomicArt from "../assets/atomic-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  genos: { src: genosArt, objectPosition: "50% 50%" },
  king: { src: kingArt, objectPosition: "50% 50%" },
  garou: { src: garouArt, objectPosition: "50% 50%" },
  tatsumaki: { src: tatsumakiArt, objectPosition: "50% 50%" },
  fubuki: { src: fubukiArt, objectPosition: "50% 50%" },
  mumen: { src: mumenArt, objectPosition: "50% 50%" },
  bang: { src: bangArt, objectPosition: "50% 50%" },
  atomic: { src: atomicArt, objectPosition: "50% 50%" },
};
