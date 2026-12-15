// ゴールデンカムイのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import sugimotoArt from "../assets/sugimoto-art.webp";
import asirpaArt from "../assets/asirpa-art.webp";
import shiraishiArt from "../assets/shiraishi-art.webp";
import ogataArt from "../assets/ogata-art.webp";
import hijikataArt from "../assets/hijikata-art.webp";
import tsurumiArt from "../assets/tsurumi-art.webp";
import tanigakiArt from "../assets/tanigaki-art.webp";
import tsukishimaArt from "../assets/tsukishima-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  sugimoto: { src: sugimotoArt, objectPosition: "50% 50%" },
  asirpa: { src: asirpaArt, objectPosition: "50% 50%" },
  shiraishi: { src: shiraishiArt, objectPosition: "50% 50%" },
  ogata: { src: ogataArt, objectPosition: "50% 50%" },
  hijikata: { src: hijikataArt, objectPosition: "50% 50%" },
  tsurumi: { src: tsurumiArt, objectPosition: "50% 50%" },
  tanigaki: { src: tanigakiArt, objectPosition: "50% 50%" },
  tsukishima: { src: tsukishimaArt, objectPosition: "50% 50%" },
};
