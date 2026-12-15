// 妖怪ウォッチ（追加）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import tsuchinokoArt from "../assets/tsuchinoko-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  tsuchinoko: { src: tsuchinokoArt, objectPosition: "50% 50%" },
};
