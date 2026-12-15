// ダークギャザリングのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import yayoiArt from "../assets/yayoi-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  yayoi: { src: yayoiArt, objectPosition: "50% 50%" },
};
