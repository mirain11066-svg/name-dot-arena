// 固定カード（鬼武者・ポケモンほか）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import musashiArt from "../assets/musashi-art.webp";
import okuniArt from "../assets/okuni-art.webp";
import takamuraArt from "../assets/takamura-art.webp";
import yoshitsuneArt from "../assets/yoshitsune-art.webp";
import ganryuArt from "../assets/ganryu-art.webp";
import SprigatitoArt from "../assets/sprigatito-art.webp";
import FloragatoArt from "../assets/floragato-art.webp";
import MeowscaradaArt from "../assets/meowscarada-art.webp";
import FuecocoArt from "../assets/fuecoco-art.webp";
import CrocalorArt from "../assets/crocalor-art.webp";
import SkeledirgeArt from "../assets/skeledirge-art.webp";
import QuaxlyArt from "../assets/quaxly-art.webp";
import QuaxwellArt from "../assets/quaxwell-art.webp";
import QuaquavalArt from "../assets/quaquaval-art.webp";
import LechonkArt from "../assets/lechonk-art.webp";
import OinkologneArt from "../assets/oinkologne-art.webp";
import TarountulaArt from "../assets/tarountula-art.webp";
import SpidopsArt from "../assets/spidops-art.webp";
import NymbleArt from "../assets/nymble-art.webp";
import LokixArt from "../assets/lokix-art.webp";
import PawmiArt from "../assets/pawmi-art.webp";
import PawmoArt from "../assets/pawmo-art.webp";
import PawmotArt from "../assets/pawmot-art.webp";
import TandemausArt from "../assets/tandemaus-art.webp";
import MausholdArt from "../assets/maushold-art.webp";
import FidoughArt from "../assets/fidough-art.webp";
import mhanejireArt from "../assets/mhanejire-art.webp";
import mhajiroArt from "../assets/mhajiro-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  musashi: { src: musashiArt, objectPosition: "50% 50%" },
  okuni: { src: okuniArt, objectPosition: "50% 0%" },
  takamura: { src: takamuraArt, objectPosition: "50% 50%" },
  yoshitsune: { src: yoshitsuneArt, objectPosition: "50% 50%" },
  ganryu: { src: ganryuArt, objectPosition: "50% 50%" },
  sprigatito: { src: SprigatitoArt, objectPosition: "50% 50%" },
  floragato: { src: FloragatoArt, objectPosition: "50% 50%" },
  meowscarada: { src: MeowscaradaArt, objectPosition: "50% 50%" },
  fuecoco: { src: FuecocoArt, objectPosition: "50% 50%" },
  crocalor: { src: CrocalorArt, objectPosition: "50% 50%" },
  skeledirge: { src: SkeledirgeArt, objectPosition: "50% 50%" },
  quaxly: { src: QuaxlyArt, objectPosition: "50% 50%" },
  quaxwell: { src: QuaxwellArt, objectPosition: "50% 50%" },
  quaquaval: { src: QuaquavalArt, objectPosition: "50% 50%" },
  lechonk: { src: LechonkArt, objectPosition: "50% 50%" },
  oinkologne: { src: OinkologneArt, objectPosition: "50% 50%" },
  tarountula: { src: TarountulaArt, objectPosition: "50% 50%" },
  spidops: { src: SpidopsArt, objectPosition: "50% 50%" },
  nymble: { src: NymbleArt, objectPosition: "50% 50%" },
  lokix: { src: LokixArt, objectPosition: "50% 50%" },
  pawmi: { src: PawmiArt, objectPosition: "50% 50%" },
  pawmo: { src: PawmoArt, objectPosition: "50% 50%" },
  pawmot: { src: PawmotArt, objectPosition: "50% 50%" },
  tandemaus: { src: TandemausArt, objectPosition: "50% 50%" },
  maushold: { src: MausholdArt, objectPosition: "50% 50%" },
  fidough: { src: FidoughArt, objectPosition: "50% 50%" },
  mhanejire: { src: mhanejireArt, objectPosition: "50% 50%" },
  mhajiro: { src: mhajiroArt, objectPosition: "50% 50%" },
};
