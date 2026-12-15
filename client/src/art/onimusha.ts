// 鬼武者のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import samanosukeArt from "../assets/samanosuke-art.webp";
import jubeiArt from "../assets/jubei-art.webp";
import jacquesArt from "../assets/jacques-art.webp";
import kaedeArt from "../assets/kaede-art.webp";
import nobunagaArt from "../assets/nobunaga-art.webp";
import hideyoshiArt from "../assets/hideyoshi-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  samanosuke: { src: samanosukeArt, objectPosition: "50% 50%" },
  jubei: { src: jubeiArt, objectPosition: "50% 50%" },
  jacques: { src: jacquesArt, objectPosition: "50% 50%" },
  kaede: { src: kaedeArt, objectPosition: "50% 50%" },
  nobunaga: { src: nobunagaArt, objectPosition: "50% 50%" },
  hideyoshi: { src: hideyoshiArt, objectPosition: "50% 50%" },
};
