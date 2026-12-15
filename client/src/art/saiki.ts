// 斉木楠雄のΨ難のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import saikiArt from "../assets/saiki-art.webp";
import nendouArt from "../assets/nendou-art.webp";
import kaidouArt from "../assets/kaidou-art.webp";
import teruhashiArt from "../assets/teruhashi-art.webp";
import kuboyasuArt from "../assets/kuboyasu-art.webp";
import toritsukaArt from "../assets/toritsuka-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  saiki: { src: saikiArt, objectPosition: "50% 50%" },
  nendou: { src: nendouArt, objectPosition: "50% 50%" },
  kaidou: { src: kaidouArt, objectPosition: "50% 50%" },
  teruhashi: { src: teruhashiArt, objectPosition: "50% 50%" },
  kuboyasu: { src: kuboyasuArt, objectPosition: "50% 50%" },
  toritsuka: { src: toritsukaArt, objectPosition: "50% 50%" },
};
