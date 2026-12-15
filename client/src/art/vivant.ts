// VIVANTのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import nogiArt from "../assets/nogi-art.webp";
import nozakiArt from "../assets/nozaki-art.webp";
import drumArt from "../assets/drum-art.webp";
import bekiArt from "../assets/beki-art.webp";
import nokoruArt from "../assets/nokoru-art.webp";
import jamineArt from "../assets/jamine-art.webp";
import kurosuArt from "../assets/kurosu-art.webp";
import shinjoArt from "../assets/shinjo-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  nogi: { src: nogiArt, objectPosition: "50% 50%" },
  nozaki: { src: nozakiArt, objectPosition: "50% 50%" },
  drum: { src: drumArt, objectPosition: "50% 50%" },
  beki: { src: bekiArt, objectPosition: "50% 50%" },
  nokoru: { src: nokoruArt, objectPosition: "50% 50%" },
  jamine: { src: jamineArt, objectPosition: "50% 50%" },
  kurosu: { src: kurosuArt, objectPosition: "50% 50%" },
  shinjo: { src: shinjoArt, objectPosition: "50% 50%" },
};
