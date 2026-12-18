// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import gmoltresArt from "../assets/gmoltres-art.webp";
import dratiniArt from "../assets/dratini-art.webp";
import dragonairArt from "../assets/dragonair-art.webp";
import dragoniteArt from "../assets/dragonite-art.webp";
import mewtwoArt from "../assets/mewtwo-art.webp";
import mewArt from "../assets/mew-art.webp";
import armoredmewtwoArt from "../assets/armoredmewtwo-art.webp";
import saitamaArt from "../assets/saitama-art.webp";
import doraemonArt from "../assets/doraemon-art.webp";
import kirbyArt from "../assets/kirby-art.webp";
import tornadusArt from "../assets/tornadus-art.webp";
import mimikyuArt from "../assets/mimikyu-art.webp";
import gokuArt from "../assets/goku-art-v2.webp";
import yushaArt from "../assets/yusha-art.webp";
import ayanokojiArt from "../assets/ayanokoji-art.webp";
import lusamineArt from "../assets/lusamine-art.webp";
import slimeArt from "../assets/slime-art.webp";
import noctisArt from "../assets/noctis-art.webp";
import hunterArt from "../assets/hunter-art.webp";
import linkArt from "../assets/link-art.webp";
import hanakappaArt from "../assets/hanakappa-art.webp";
import metagrossArt from "../assets/metagross-art-v3.webp"; // nda-metagross-nobuttons-v1
import nanaArt from "../assets/nana-art.webp";
import hanakoArt from "../assets/hanako-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  gmoltres: { src: gmoltresArt, objectPosition: "50% 50%" },
  dratini: { src: dratiniArt, objectPosition: "50% 50%" },
  dragonair: { src: dragonairArt, objectPosition: "50% 50%" },
  dragonite: { src: dragoniteArt, objectPosition: "50% 50%" },
  mewtwo: { src: mewtwoArt, objectPosition: "50% 50%" },
  mew: { src: mewArt, objectPosition: "50% 50%" },
  armoredmewtwo: { src: armoredmewtwoArt, objectPosition: "50% 50%" },
  saitama: { src: saitamaArt, objectPosition: "50% 50%" },
  doraemon: { src: doraemonArt, objectPosition: "50% 50%" },
  kirby: { src: kirbyArt, objectPosition: "50% 50%" },
  tornadus: { src: tornadusArt, objectPosition: "50% 50%" },
  mimikyu: { src: mimikyuArt, objectPosition: "50% 50%" },
  goku: { src: gokuArt, objectPosition: "50% 50%" },
  yusha: { src: yushaArt, objectPosition: "50% 50%" },
  yusha11: { src: yushaArt, objectPosition: "50% 50%" },
  ayanokoji: { src: ayanokojiArt, objectPosition: "50% 50%" },
  lusamine: { src: lusamineArt, objectPosition: "50% 0%" },
  slime: { src: slimeArt, objectPosition: "50% 50%" },
  noctis: { src: noctisArt, objectPosition: "50% 50%" },
  hunter: { src: hunterArt, objectPosition: "50% 50%" },
  link: { src: linkArt, objectPosition: "50% 50%" },
  hanakappa: { src: hanakappaArt, objectPosition: "50% 50%" },
  metagross: { src: metagrossArt, objectPosition: "50% 50%" },
  nana: { src: nanaArt, objectPosition: "50% 50%" },
  hanako: { src: hanakoArt, objectPosition: "50% 50%" },
};
