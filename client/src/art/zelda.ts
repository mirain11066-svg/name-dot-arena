// ゼルダの伝説のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import zeldaArt from "../assets/zelda-art.webp";
import ganondorfArt from "../assets/ganondorf-art.webp";
import midnaArt from "../assets/midna-art.webp";
import tetraArt from "../assets/tetra-art.webp";
import miphaArt from "../assets/mipha-art.webp";
import urbosaArt from "../assets/urbosa-art.webp";
import impaArt from "../assets/impa-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  zelda: { src: zeldaArt, objectPosition: "50% 50%" },
  ganondorf: { src: ganondorfArt, objectPosition: "50% 50%" },
  midna: { src: midnaArt, objectPosition: "50% 50%" },
  tetra: { src: tetraArt, objectPosition: "50% 50%" },
  mipha: { src: miphaArt, objectPosition: "50% 50%" },
  urbosa: { src: urbosaArt, objectPosition: "50% 50%" },
  impa: { src: impaArt, objectPosition: "50% 50%" },
};
