// 固定カード（鬼武者・ポケモンほか）（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import SlitherwingArt from "../assets/slitherwing-art.webp";
import SandyshocksArt from "../assets/sandyshocks-art.webp";
import IrontreadsArt from "../assets/irontreads-art.webp";
import IronbundleArt from "../assets/ironbundle-art.webp";
import IronhandsArt from "../assets/ironhands-art.webp";
import IronjugulisArt from "../assets/ironjugulis-art.webp";
import IronmothArt from "../assets/ironmoth-art.webp";
import IronthornsArt from "../assets/ironthorns-art.webp";
import FrigibaxArt from "../assets/frigibax-art.webp";
import ArctibaxArt from "../assets/arctibax-art.webp";
import BaxcaliburArt from "../assets/baxcalibur-art-v2.webp";
import GimmighoulArt from "../assets/gimmighoul-art.webp";
import GholdengoArt from "../assets/gholdengo-art.webp";
import WochienArt from "../assets/wochien-art.webp";
import ChienpaoArt from "../assets/chienpao-art.webp";
import TingluArt from "../assets/tinglu-art.webp";
import ChiyuArt from "../assets/chiyu-art.webp";
import RoaringmoonArt from "../assets/roaringmoon-art.webp";
import IronvaliantArt from "../assets/ironvaliant-art.webp";
import KoraidonArt from "../assets/koraidon-art.webp";
import MiraidonArt from "../assets/miraidon-art.webp";
import WalkingwakeArt from "../assets/walkingwake-art.webp";
import IronleavesArt from "../assets/ironleaves-art.webp";
import PoltchageistArt from "../assets/poltchageist-art.webp";
import SinistchaArt from "../assets/sinistcha-art.webp";
import DipplinArt from "../assets/dipplin-art.webp";
import HydrappleArt from "../assets/hydrapple-art.webp";
import PecharuntArt from "../assets/pecharunt-art.webp";
import OgerponArt from "../assets/ogerpon-art-v2.webp"; // nda-ogerpon-masks-v1
import OgerponWellspringArt from "../assets/ogerponwellspring-art-v1.webp";
import OgerponHearthflameArt from "../assets/ogerponhearthflame-art-v1.webp";
import OgerponCornerstoneArt from "../assets/ogerponcornerstone-art-v1.webp";
import OkidogiArt from "../assets/okidogi-art.webp";
import MunkidoriArt from "../assets/munkidori-art.webp";
import FezandipitiArt from "../assets/fezandipiti-art.webp";
import TerapagosArt from "../assets/terapagos-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  slitherwing: { src: SlitherwingArt, objectPosition: "50% 50%" },
  sandyshocks: { src: SandyshocksArt, objectPosition: "50% 50%" },
  irontreads: { src: IrontreadsArt, objectPosition: "50% 50%" },
  ironbundle: { src: IronbundleArt, objectPosition: "50% 50%" },
  ironhands: { src: IronhandsArt, objectPosition: "50% 50%" },
  ironjugulis: { src: IronjugulisArt, objectPosition: "50% 50%" },
  ironmoth: { src: IronmothArt, objectPosition: "50% 50%" },
  ironthorns: { src: IronthornsArt, objectPosition: "50% 50%" },
  frigibax: { src: FrigibaxArt, objectPosition: "50% 50%" },
  arctibax: { src: ArctibaxArt, objectPosition: "50% 50%" },
  baxcalibur: { src: BaxcaliburArt, objectPosition: "50% 50%" },
  gimmighoul: { src: GimmighoulArt, objectPosition: "50% 50%" },
  gholdengo: { src: GholdengoArt, objectPosition: "50% 50%" },
  wochien: { src: WochienArt, objectPosition: "50% 50%" },
  chienpao: { src: ChienpaoArt, objectPosition: "50% 50%" },
  tinglu: { src: TingluArt, objectPosition: "50% 50%" },
  chiyu: { src: ChiyuArt, objectPosition: "50% 50%" },
  roaringmoon: { src: RoaringmoonArt, objectPosition: "50% 50%" },
  ironvaliant: { src: IronvaliantArt, objectPosition: "50% 50%" },
  koraidon: { src: KoraidonArt, objectPosition: "50% 50%" },
  miraidon: { src: MiraidonArt, objectPosition: "50% 50%" },
  walkingwake: { src: WalkingwakeArt, objectPosition: "50% 50%" },
  ironleaves: { src: IronleavesArt, objectPosition: "50% 50%" },
  poltchageist: { src: PoltchageistArt, objectPosition: "50% 50%" },
  sinistcha: { src: SinistchaArt, objectPosition: "50% 50%" },
  dipplin: { src: DipplinArt, objectPosition: "50% 50%" },
  hydrapple: { src: HydrappleArt, objectPosition: "50% 50%" },
  pecharunt: { src: PecharuntArt, objectPosition: "50% 50%" },
  ogerpon: { src: OgerponArt, objectPosition: "50% 50%" }, // nda-ogerpon-masks-v1
  ogerponwellspring: { src: OgerponWellspringArt, objectPosition: "50% 50%" },
  ogerponhearthflame: { src: OgerponHearthflameArt, objectPosition: "50% 50%" },
  ogerponcornerstone: { src: OgerponCornerstoneArt, objectPosition: "50% 50%" },
  okidogi: { src: OkidogiArt, objectPosition: "50% 50%" },
  munkidori: { src: MunkidoriArt, objectPosition: "50% 50%" },
  fezandipiti: { src: FezandipitiArt, objectPosition: "50% 50%" },
  terapagos: { src: TerapagosArt, objectPosition: "50% 50%" },
};
