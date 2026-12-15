// キングダムのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import shinArt from "../assets/shin-art.webp";
import eiseiArt from "../assets/eisei-art.webp";
import oukiArt from "../assets/ouki-art.webp";
import kyoukaiArt from "../assets/kyoukai-art.webp";
import ribokuArt from "../assets/riboku-art.webp";
import kankiArt from "../assets/kanki-art.webp";
import youtanwaArt from "../assets/youtanwa-art.webp";
import karyoutenArt from "../assets/karyouten-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  shin: { src: shinArt, objectPosition: "50% 50%" },
  eisei: { src: eiseiArt, objectPosition: "50% 50%" },
  ouki: { src: oukiArt, objectPosition: "50% 50%" },
  kyoukai: { src: kyoukaiArt, objectPosition: "50% 50%" },
  riboku: { src: ribokuArt, objectPosition: "50% 50%" },
  kanki: { src: kankiArt, objectPosition: "50% 50%" },
  youtanwa: { src: youtanwaArt, objectPosition: "50% 50%" },
  karyouten: { src: karyoutenArt, objectPosition: "50% 50%" },
};
