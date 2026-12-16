// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import trubbishArt from "../assets/trubbish-art.webp";
import garbodorArt from "../assets/garbodor-art.webp";
import garbodorGigantamaxArt from "../assets/garbodor-gigantamax-art.webp";
import zoruaArt from "../assets/zorua-art.webp";
import zoroarkArt from "../assets/zoroark-art.webp";
import hzoruaArt from "../assets/hzorua-art.webp";
import hzoroarkArt from "../assets/hzoroark-art.webp";
import minccinoArt from "../assets/minccino-art.webp";
import cinccinoArt from "../assets/cinccino-art.webp";
import gothitaArt from "../assets/gothita-art.webp";
import gothoritaArt from "../assets/gothorita-art.webp";
import gothitelleArt from "../assets/gothitelle-art.webp";
import solosisArt from "../assets/solosis-art.webp";
import duosionArt from "../assets/duosion-art.webp";
import reuniclusArt from "../assets/reuniclus-art.webp";
import ducklettArt from "../assets/ducklett-art.webp";
import swannaArt from "../assets/swanna-art.webp";
import vanilliteArt from "../assets/vanillite-art.webp";
import vanillishArt from "../assets/vanillish-art.webp";
import vanilluxeArt from "../assets/vanilluxe-art.webp";
import deerlingArt from "../assets/deerling-art.webp";
import sigilyphArt from "../assets/sigilyph-art.webp";
import yamaskArt from "../assets/yamask-art.webp";
import cofagrigusArt from "../assets/cofagrigus-art.webp";
import gyamaskArt from "../assets/gyamask-art.webp";
import runerigusArt from "../assets/runerigus-art.webp";
import tirtougaArt from "../assets/tirtouga-art.webp";
import carracostaArt from "../assets/carracosta-art.webp";
import archenArt from "../assets/archen-art.webp";
import archeopsArt from "../assets/archeops-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  trubbish: { src: trubbishArt, objectPosition: "50% 50%" },
  garbodor: { src: garbodorArt, objectPosition: "50% 50%" },
  "garbodor-gigantamax": { src: garbodorGigantamaxArt, objectPosition: "50% 50%" },
  zorua: { src: zoruaArt, objectPosition: "50% 50%" },
  zoroark: { src: zoroarkArt, objectPosition: "50% 50%" },
  hzorua: { src: hzoruaArt, objectPosition: "50% 50%" },
  hzoroark: { src: hzoroarkArt, objectPosition: "50% 50%" },
  minccino: { src: minccinoArt, objectPosition: "50% 50%" },
  cinccino: { src: cinccinoArt, objectPosition: "50% 50%" },
  gothita: { src: gothitaArt, objectPosition: "50% 50%" },
  gothorita: { src: gothoritaArt, objectPosition: "50% 50%" },
  gothitelle: { src: gothitelleArt, objectPosition: "50% 50%" },
  solosis: { src: solosisArt, objectPosition: "50% 50%" },
  duosion: { src: duosionArt, objectPosition: "50% 50%" },
  reuniclus: { src: reuniclusArt, objectPosition: "50% 50%" },
  ducklett: { src: ducklettArt, objectPosition: "50% 50%" },
  swanna: { src: swannaArt, objectPosition: "50% 50%" },
  vanillite: { src: vanilliteArt, objectPosition: "50% 50%" },
  vanillish: { src: vanillishArt, objectPosition: "50% 50%" },
  vanilluxe: { src: vanilluxeArt, objectPosition: "50% 50%" },
  deerling: { src: deerlingArt, objectPosition: "50% 50%" },
  sigilyph: { src: sigilyphArt, objectPosition: "50% 50%" },
  yamask: { src: yamaskArt, objectPosition: "50% 50%" },
  cofagrigus: { src: cofagrigusArt, objectPosition: "50% 50%" },
  gyamask: { src: gyamaskArt, objectPosition: "50% 50%" },
  runerigus: { src: runerigusArt, objectPosition: "50% 50%" },
  tirtouga: { src: tirtougaArt, objectPosition: "50% 50%" },
  carracosta: { src: carracostaArt, objectPosition: "50% 50%" },
  archen: { src: archenArt, objectPosition: "50% 50%" },
  archeops: { src: archeopsArt, objectPosition: "50% 50%" },
};
