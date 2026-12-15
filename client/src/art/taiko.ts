// 太鼓の達人のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import dontyanArt from "../assets/dontyan-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  dontyan: { src: dontyanArt, objectPosition: "50% 50%" },
};
