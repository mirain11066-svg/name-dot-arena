// バッチ22: 七つの大罪続き残り + FF14繰り上げのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import ntsgriamoreArt from "../assets/ntsgriamore-art.webp";
import ntshendricksonArt from "../assets/ntshendrickson-art.webp";
import ntsdreyfusArt from "../assets/ntsdreyfus-art.webp";
import ntshelbramArt from "../assets/ntshelbram-art.webp";
import ntszaratrasArt from "../assets/ntszaratras-art.webp";
import ntsgerheadeArt from "../assets/ntsgerheade-art.webp";
import ntsmatronaArt from "../assets/ntsmatrona-art.webp";
import ntssarielArt from "../assets/ntssariel-art.webp";
import ntstarmielArt from "../assets/ntstarmiel-art.webp";
import ntsludocielArt from "../assets/ntsludociel-art.webp";
import ntsmaelArt from "../assets/ntsmael-art.webp";
import ntscathArt from "../assets/ntscath-art.webp";
import ntswildArt from "../assets/ntswild-art.webp";
import ff14uriangerArt from "../assets/ff14urianger-art.webp";
import ff14grahaArt from "../assets/ff14graha-art.webp";
import ff14tataruArt from "../assets/ff14tataru-art.webp";
import ff14hildibrandArt from "../assets/ff14hildibrand-art.webp";
import ff14nanamoArt from "../assets/ff14nanamo-art.webp";
import ff14raubahnArt from "../assets/ff14raubahn-art.webp";
import ff14merlwybArt from "../assets/ff14merlwyb-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  ntsgriamore: { src: ntsgriamoreArt, objectPosition: "50% 50%" },
  ntshendrickson: { src: ntshendricksonArt, objectPosition: "50% 50%" },
  ntsdreyfus: { src: ntsdreyfusArt, objectPosition: "50% 50%" },
  ntshelbram: { src: ntshelbramArt, objectPosition: "50% 50%" },
  ntszaratras: { src: ntszaratrasArt, objectPosition: "50% 50%" },
  ntsgerheade: { src: ntsgerheadeArt, objectPosition: "50% 50%" },
  ntsmatrona: { src: ntsmatronaArt, objectPosition: "50% 50%" },
  ntssariel: { src: ntssarielArt, objectPosition: "50% 50%" },
  ntstarmiel: { src: ntstarmielArt, objectPosition: "50% 50%" },
  ntsludociel: { src: ntsludocielArt, objectPosition: "50% 50%" },
  ntsmael: { src: ntsmaelArt, objectPosition: "50% 50%" },
  ntscath: { src: ntscathArt, objectPosition: "50% 50%" },
  ntswild: { src: ntswildArt, objectPosition: "50% 50%" },
  ff14urianger: { src: ff14uriangerArt, objectPosition: "50% 50%" },
  ff14graha: { src: ff14grahaArt, objectPosition: "50% 50%" },
  ff14tataru: { src: ff14tataruArt, objectPosition: "50% 50%" },
  ff14hildibrand: { src: ff14hildibrandArt, objectPosition: "50% 50%" },
  ff14nanamo: { src: ff14nanamoArt, objectPosition: "50% 50%" },
  ff14raubahn: { src: ff14raubahnArt, objectPosition: "50% 50%" },
  ff14merlwyb: { src: ff14merlwybArt, objectPosition: "50% 50%" },
};
