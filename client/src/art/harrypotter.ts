// ハリー・ポッターのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import ronArt from "../assets/ron-art.webp";
import harryArt from "../assets/harry-art.webp";
import hermioneArt from "../assets/hermione-art.webp";
import dumbledoreArt from "../assets/dumbledore-art.webp";
import snapeArt from "../assets/snape-art.webp";
import voldemortArt from "../assets/voldemort-art.webp";
import dracoArt from "../assets/draco-art.webp";
import hagridArt from "../assets/hagrid-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  ron: { src: ronArt, objectPosition: "50% 50%" },
  harry: { src: harryArt, objectPosition: "50% 50%" },
  hermione: { src: hermioneArt, objectPosition: "50% 50%" },
  dumbledore: { src: dumbledoreArt, objectPosition: "50% 50%" },
  snape: { src: snapeArt, objectPosition: "50% 50%" },
  voldemort: { src: voldemortArt, objectPosition: "50% 50%" },
  draco: { src: dracoArt, objectPosition: "50% 50%" },
  hagrid: { src: hagridArt, objectPosition: "50% 50%" },
};
