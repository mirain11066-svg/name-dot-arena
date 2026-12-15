// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import shuckleArt from "../assets/shuckle-art.webp";
import heracrossArt from "../assets/heracross-art.webp";
import sneaselArt from "../assets/sneasel-art.webp";
import hsneaselArt from "../assets/hsneasel-art.webp";
import weavileArt from "../assets/weavile-art.webp";
import teddiursaArt from "../assets/teddiursa-art.webp";
import ursaringArt from "../assets/ursaring-art.webp";
import ursalunaArt from "../assets/ursaluna-art.webp";
import slugmaArt from "../assets/slugma-art.webp";
import magcargoArt from "../assets/magcargo-art.webp";
import swinubArt from "../assets/swinub-art.webp";
import piloswineArt from "../assets/piloswine-art.webp";
import mamoswineArt from "../assets/mamoswine-art.webp";
import corsolaArt from "../assets/corsola-art.webp";
import gcorsolaArt from "../assets/gcorsola-art.webp";
import remoraidArt from "../assets/remoraid-art.webp";
import octilleryArt from "../assets/octillery-art.webp";
import delibirdArt from "../assets/delibird-art.webp";
import mantineArt from "../assets/mantine-art.webp";
import skarmoryArt from "../assets/skarmory-art.webp";
import houndourArt from "../assets/houndour-art.webp";
import houndoomArt from "../assets/houndoom-art.webp";
import kingdraArt from "../assets/kingdra-art.webp";
import phanpyArt from "../assets/phanpy-art.webp";
import donphanArt from "../assets/donphan-art.webp";
import porygon2Art from "../assets/porygon2-art.webp";
import porygonzArt from "../assets/porygonz-art.webp";
import stantlerArt from "../assets/stantler-art.webp";
import wyrdeerArt from "../assets/wyrdeer-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  shuckle: { src: shuckleArt, objectPosition: "50% 50%" },
  heracross: { src: heracrossArt, objectPosition: "50% 50%" },
  sneasel: { src: sneaselArt, objectPosition: "50% 50%" },
  hsneasel: { src: hsneaselArt, objectPosition: "50% 50%" },
  weavile: { src: weavileArt, objectPosition: "50% 50%" },
  teddiursa: { src: teddiursaArt, objectPosition: "50% 50%" },
  ursaring: { src: ursaringArt, objectPosition: "50% 50%" },
  ursaluna: { src: ursalunaArt, objectPosition: "50% 50%" },
  slugma: { src: slugmaArt, objectPosition: "50% 50%" },
  magcargo: { src: magcargoArt, objectPosition: "50% 50%" },
  swinub: { src: swinubArt, objectPosition: "50% 50%" },
  piloswine: { src: piloswineArt, objectPosition: "50% 50%" },
  mamoswine: { src: mamoswineArt, objectPosition: "50% 50%" },
  corsola: { src: corsolaArt, objectPosition: "50% 50%" },
  gcorsola: { src: gcorsolaArt, objectPosition: "50% 50%" },
  remoraid: { src: remoraidArt, objectPosition: "50% 50%" },
  octillery: { src: octilleryArt, objectPosition: "50% 50%" },
  delibird: { src: delibirdArt, objectPosition: "50% 50%" },
  mantine: { src: mantineArt, objectPosition: "50% 50%" },
  skarmory: { src: skarmoryArt, objectPosition: "50% 50%" },
  houndour: { src: houndourArt, objectPosition: "50% 50%" },
  houndoom: { src: houndoomArt, objectPosition: "50% 50%" },
  kingdra: { src: kingdraArt, objectPosition: "50% 50%" },
  phanpy: { src: phanpyArt, objectPosition: "50% 50%" },
  donphan: { src: donphanArt, objectPosition: "50% 50%" },
  porygon2: { src: porygon2Art, objectPosition: "50% 50%" },
  porygonz: { src: porygonzArt, objectPosition: "50% 50%" },
  stantler: { src: stantlerArt, objectPosition: "50% 50%" },
  wyrdeer: { src: wyrdeerArt, objectPosition: "50% 50%" },
};
