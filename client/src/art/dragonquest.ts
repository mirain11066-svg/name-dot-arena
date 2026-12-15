// ドラゴンクエストのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import ryuouArt from "../assets/ryuou-art.webp";
import zomaArt from "../assets/zoma-art.webp";
import baramosArt from "../assets/baramos-art.webp";
import pisaroArt from "../assets/pisaro-art.webp";
import estarkArt from "../assets/estark-art.webp";
import terryArt from "../assets/terry-art.webp";
import arenaArt from "../assets/arena-art.webp";
import cliftArt from "../assets/clift-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  ryuou: { src: ryuouArt, objectPosition: "50% 50%" },
  zoma: { src: zomaArt, objectPosition: "50% 50%" },
  baramos: { src: baramosArt, objectPosition: "50% 50%" },
  pisaro: { src: pisaroArt, objectPosition: "50% 50%" },
  estark: { src: estarkArt, objectPosition: "50% 50%" },
  terry: { src: terryArt, objectPosition: "50% 50%" },
  arena: { src: arenaArt, objectPosition: "50% 50%" },
  clift: { src: cliftArt, objectPosition: "50% 50%" },
};
