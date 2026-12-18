// 固定カード（鬼武者・ポケモンほか）（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import DachsbunArt from "../assets/dachsbun-art.webp";
import SmolivArt from "../assets/smoliv-art.webp";
import DollivArt from "../assets/dolliv-art.webp";
import ArbolivaArt from "../assets/arboliva-art.webp";
import SquawkabillyArt from "../assets/squawkabilly-art.webp";
import NacliArt from "../assets/nacli-art.webp";
import NaclstackArt from "../assets/naclstack-art.webp";
import GarganaclArt from "../assets/garganacl-art.webp";
import CharcadetArt from "../assets/charcadet-art.webp";
import ArmarougeArt from "../assets/armarouge-art.webp";
// nda-ceruledge-art-v2: 旧定義側も肩顔なし新絵を指す
// (マージ順で旧絵が勝っても新絵になる)。
import CeruledgeArt from "../assets/ceruledge2026c-art.webp";
import TadbulbArt from "../assets/tadbulb-art.webp";
import BelliboltArt from "../assets/bellibolt-art.webp";
import WattrelArt from "../assets/wattrel-art.webp";
import KilowattrelArt from "../assets/kilowattrel-art.webp";
import MaschiffArt from "../assets/maschiff-art.webp";
import MabosstiffArt from "../assets/mabosstiff-art.webp";
import ShroodleArt from "../assets/shroodle-art.webp";
import GrafaiaiArt from "../assets/grafaiai-art.webp";
import BramblinArt from "../assets/bramblin-art.webp";
import BrambleghastArt from "../assets/brambleghast-art.webp";
import ToedscoolArt from "../assets/toedscool-art.webp";
import ToedscruelArt from "../assets/toedscruel-art.webp";
import KlawfArt from "../assets/klawf-art.webp";
import CapsakidArt from "../assets/capsakid-art.webp";
import ScovillainArt from "../assets/scovillain-art.webp";
import RellorArt from "../assets/rellor-art.webp";
import RabscaArt from "../assets/rabsca-art.webp";
import FlittleArt from "../assets/flittle-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  dachsbun: { src: DachsbunArt, objectPosition: "50% 50%" },
  smoliv: { src: SmolivArt, objectPosition: "50% 50%" },
  dolliv: { src: DollivArt, objectPosition: "50% 50%" },
  arboliva: { src: ArbolivaArt, objectPosition: "50% 50%" },
  squawkabilly: { src: SquawkabillyArt, objectPosition: "50% 50%" },
  nacli: { src: NacliArt, objectPosition: "50% 50%" },
  naclstack: { src: NaclstackArt, objectPosition: "50% 50%" },
  garganacl: { src: GarganaclArt, objectPosition: "50% 50%" },
  charcadet: { src: CharcadetArt, objectPosition: "50% 50%" },
  armarouge: { src: ArmarougeArt, objectPosition: "50% 50%" },
  ceruledge: { src: CeruledgeArt, objectPosition: "50% 50%" },
  tadbulb: { src: TadbulbArt, objectPosition: "50% 50%" },
  bellibolt: { src: BelliboltArt, objectPosition: "50% 50%" },
  wattrel: { src: WattrelArt, objectPosition: "50% 50%" },
  kilowattrel: { src: KilowattrelArt, objectPosition: "50% 50%" },
  maschiff: { src: MaschiffArt, objectPosition: "50% 50%" },
  mabosstiff: { src: MabosstiffArt, objectPosition: "50% 50%" },
  shroodle: { src: ShroodleArt, objectPosition: "50% 50%" },
  grafaiai: { src: GrafaiaiArt, objectPosition: "50% 50%" },
  bramblin: { src: BramblinArt, objectPosition: "50% 50%" },
  brambleghast: { src: BrambleghastArt, objectPosition: "50% 50%" },
  toedscool: { src: ToedscoolArt, objectPosition: "50% 50%" },
  toedscruel: { src: ToedscruelArt, objectPosition: "50% 50%" },
  klawf: { src: KlawfArt, objectPosition: "50% 50%" },
  capsakid: { src: CapsakidArt, objectPosition: "50% 50%" },
  scovillain: { src: ScovillainArt, objectPosition: "50% 50%" },
  rellor: { src: RellorArt, objectPosition: "50% 50%" },
  rabsca: { src: RabscaArt, objectPosition: "50% 50%" },
  flittle: { src: FlittleArt, objectPosition: "50% 50%" },
};
