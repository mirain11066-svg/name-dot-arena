// 固定カード（鬼武者・ポケモンほか）（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import EspathraArt from "../assets/espathra-art.webp";
import TinkatinkArt from "../assets/tinkatink-art.webp";
import TinkatuffArt from "../assets/tinkatuff-art.webp";
import TinkatonArt from "../assets/tinkaton-art.webp";
import WiglettArt from "../assets/wiglett-art.webp";
import WugtrioArt from "../assets/wugtrio-art.webp";
import BombirdierArt from "../assets/bombirdier-art.webp";
import FinizenArt from "../assets/finizen-art.webp";
import PalafinArt from "../assets/palafin-art.webp";
import VaroomArt from "../assets/varoom-art.webp";
import RevavroomArt from "../assets/revavroom-art.webp";
import CyclizarArt from "../assets/cyclizar-art.webp";
import OrthwormArt from "../assets/orthworm-art.webp";
import GlimmetArt from "../assets/glimmet-art.webp";
import GlimmoraArt from "../assets/glimmora-art.webp";
import GreavardArt from "../assets/greavard-art.webp";
import HoundstoneArt from "../assets/houndstone-art.webp";
import FlamigoArt from "../assets/flamigo-art.webp";
import CetoddleArt from "../assets/cetoddle-art.webp";
import CetitanArt from "../assets/cetitan-art.webp";
import VeluzaArt from "../assets/veluza-art.webp";
import DondozoArt from "../assets/dondozo-art.webp";
import TatsugiriArt from "../assets/tatsugiri-art.webp";
import AnnihilapeArt from "../assets/annihilape-art.webp";
import ClodsireArt from "../assets/clodsire-art.webp";
import GreattuskArt from "../assets/greattusk-art.webp";
import ScreamtailArt from "../assets/screamtail-art.webp";
import BrutebonnetArt from "../assets/brutebonnet-art.webp";
import FluttermaneArt from "../assets/fluttermane-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  espathra: { src: EspathraArt, objectPosition: "50% 50%" },
  tinkatink: { src: TinkatinkArt, objectPosition: "50% 50%" },
  tinkatuff: { src: TinkatuffArt, objectPosition: "50% 50%" },
  tinkaton: { src: TinkatonArt, objectPosition: "50% 50%" },
  wiglett: { src: WiglettArt, objectPosition: "50% 50%" },
  wugtrio: { src: WugtrioArt, objectPosition: "50% 50%" },
  bombirdier: { src: BombirdierArt, objectPosition: "50% 50%" },
  finizen: { src: FinizenArt, objectPosition: "50% 50%" },
  palafin: { src: PalafinArt, objectPosition: "50% 50%" },
  varoom: { src: VaroomArt, objectPosition: "50% 50%" },
  revavroom: { src: RevavroomArt, objectPosition: "50% 50%" },
  cyclizar: { src: CyclizarArt, objectPosition: "50% 50%" },
  orthworm: { src: OrthwormArt, objectPosition: "50% 50%" },
  glimmet: { src: GlimmetArt, objectPosition: "50% 50%" },
  glimmora: { src: GlimmoraArt, objectPosition: "50% 50%" },
  greavard: { src: GreavardArt, objectPosition: "50% 50%" },
  houndstone: { src: HoundstoneArt, objectPosition: "50% 50%" },
  flamigo: { src: FlamigoArt, objectPosition: "50% 50%" },
  cetoddle: { src: CetoddleArt, objectPosition: "50% 50%" },
  cetitan: { src: CetitanArt, objectPosition: "50% 50%" },
  veluza: { src: VeluzaArt, objectPosition: "50% 50%" },
  dondozo: { src: DondozoArt, objectPosition: "50% 50%" },
  tatsugiri: { src: TatsugiriArt, objectPosition: "50% 50%" },
  annihilape: { src: AnnihilapeArt, objectPosition: "50% 50%" },
  clodsire: { src: ClodsireArt, objectPosition: "50% 50%" },
  greattusk: { src: GreattuskArt, objectPosition: "50% 50%" },
  screamtail: { src: ScreamtailArt, objectPosition: "50% 50%" },
  brutebonnet: { src: BrutebonnetArt, objectPosition: "50% 50%" },
  fluttermane: { src: FluttermaneArt, objectPosition: "50% 50%" },
};
