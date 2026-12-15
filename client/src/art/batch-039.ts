// バッチ39: ブロスタ残り12枚＋にゃんこ大戦争8枚のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import bssandyArt from "../assets/bssandy-art.webp";
import bssurgeArt from "../assets/bssurge-art.webp";
import bsjessieArt from "../assets/bsjessie-art.webp";
import bsdynamikeArt from "../assets/bsdynamike-art.webp";
import bstaraArt from "../assets/bstara-art.webp";
import bsmortisArt from "../assets/bsmortis-art.webp";
import bspocoArt from "../assets/bspoco-art.webp";
import bselprimoArt from "../assets/bselprimo-art.webp";
import bsnitaArt from "../assets/bsnita-art.webp";
import bsboArt from "../assets/bsbo-art.webp";
import bsedgarArt from "../assets/bsedgar-art.webp";
import bsfangArt from "../assets/bsfang-art.webp";
import ncbattleArt from "../assets/ncbattle-art.webp";
import nckimoArt from "../assets/nckimo-art.webp";
import ncushiArt from "../assets/ncushi-art.webp";
import nctoriArt from "../assets/nctori-art.webp";
import ncfishArt from "../assets/ncfish-art.webp";
import nctokageArt from "../assets/nctokage-art.webp";
import ncmutoArt from "../assets/ncmuto-art.webp";
import ncvalkyrieArt from "../assets/ncvalkyrie-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  bssandy: { src: bssandyArt, objectPosition: "50% 50%" },
  bssurge: { src: bssurgeArt, objectPosition: "50% 50%" },
  bsjessie: { src: bsjessieArt, objectPosition: "50% 50%" },
  bsdynamike: { src: bsdynamikeArt, objectPosition: "50% 50%" },
  bstara: { src: bstaraArt, objectPosition: "50% 50%" },
  bsmortis: { src: bsmortisArt, objectPosition: "50% 50%" },
  bspoco: { src: bspocoArt, objectPosition: "50% 50%" },
  bselprimo: { src: bselprimoArt, objectPosition: "50% 50%" },
  bsnita: { src: bsnitaArt, objectPosition: "50% 50%" },
  bsbo: { src: bsboArt, objectPosition: "50% 50%" },
  bsedgar: { src: bsedgarArt, objectPosition: "50% 50%" },
  bsfang: { src: bsfangArt, objectPosition: "50% 50%" },
  ncbattle: { src: ncbattleArt, objectPosition: "50% 50%" },
  nckimo: { src: nckimoArt, objectPosition: "50% 50%" },
  ncushi: { src: ncushiArt, objectPosition: "50% 50%" },
  nctori: { src: nctoriArt, objectPosition: "50% 50%" },
  ncfish: { src: ncfishArt, objectPosition: "50% 50%" },
  nctokage: { src: nctokageArt, objectPosition: "50% 50%" },
  ncmuto: { src: ncmutoArt, objectPosition: "50% 50%" },
  ncvalkyrie: { src: ncvalkyrieArt, objectPosition: "50% 50%" },
};
