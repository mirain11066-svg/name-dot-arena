// タコピーの原罪のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import takopiArt from "../assets/takopi-art.webp";
import shizukaArt from "../assets/shizuka-art.webp";
import marinaArt from "../assets/marina-art.webp";
import naokiArt from "../assets/naoki-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  takopi: { src: takopiArt, objectPosition: "50% 50%" },
  shizuka: { src: shizukaArt, objectPosition: "50% 50%" },
  marina: { src: marinaArt, objectPosition: "50% 50%" },
  naoki: { src: naokiArt, objectPosition: "50% 50%" },
};
