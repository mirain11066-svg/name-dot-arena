// ダンボール戦機のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import banArt from "../assets/ban-art.webp";
import amilbxArt from "../assets/amilbx-art.webp";
import kazuyalbxArt from "../assets/kazuyalbx-art.webp";
import ranlbxArt from "../assets/ranlbx-art.webp";
import sendoArt from "../assets/sendo-art.webp";
import goudaArt from "../assets/gouda-art.webp";
import zaizenArt from "../assets/zaizen-art.webp";
import hiroArt from "../assets/hiro-art.webp";
import jessicaArt from "../assets/jessica-art.webp";
import asukalbxArt from "../assets/asukalbx-art.webp";
import yagamiArt from "../assets/yagami-art.webp";
import junichiroArt from "../assets/junichiro-art.webp";
import achillesArt from "../assets/achilles-art.webp";
import odinlbxArt from "../assets/odinlbx-art.webp";
import pandoraArt from "../assets/pandora-art.webp";
import elysionArt from "../assets/elysion-art.webp";
import minervaArt from "../assets/minerva-art.webp";
import jeannedArt from "../assets/jeanned-art.webp";
import tritonArt from "../assets/triton-art.webp";
import perseusArt from "../assets/perseus-art.webp";
import icarusArt from "../assets/icarus-art.webp";
import luciferlbxArt from "../assets/luciferlbx-art.webp";
import emperorlbxArt from "../assets/emperorlbx-art.webp";
import zenonArt from "../assets/zenon-art.webp";
import kaidojinArt from "../assets/kaidojin-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  ban: { src: banArt, objectPosition: "50% 50%" },
  amilbx: { src: amilbxArt, objectPosition: "50% 50%" },
  kazuyalbx: { src: kazuyalbxArt, objectPosition: "50% 50%" },
  ranlbx: { src: ranlbxArt, objectPosition: "50% 50%" },
  sendo: { src: sendoArt, objectPosition: "50% 50%" },
  gouda: { src: goudaArt, objectPosition: "50% 50%" },
  zaizen: { src: zaizenArt, objectPosition: "50% 50%" },
  hiro: { src: hiroArt, objectPosition: "50% 50%" },
  jessica: { src: jessicaArt, objectPosition: "50% 50%" },
  asukalbx: { src: asukalbxArt, objectPosition: "50% 50%" },
  yagami: { src: yagamiArt, objectPosition: "50% 50%" },
  junichiro: { src: junichiroArt, objectPosition: "50% 50%" },
  achilles: { src: achillesArt, objectPosition: "50% 50%" },
  odinlbx: { src: odinlbxArt, objectPosition: "50% 50%" },
  pandora: { src: pandoraArt, objectPosition: "50% 50%" },
  elysion: { src: elysionArt, objectPosition: "50% 50%" },
  minerva: { src: minervaArt, objectPosition: "50% 50%" },
  jeanned: { src: jeannedArt, objectPosition: "50% 50%" },
  triton: { src: tritonArt, objectPosition: "50% 50%" },
  perseus: { src: perseusArt, objectPosition: "50% 50%" },
  icarus: { src: icarusArt, objectPosition: "50% 50%" },
  luciferlbx: { src: luciferlbxArt, objectPosition: "50% 50%" },
  emperorlbx: { src: emperorlbxArt, objectPosition: "50% 50%" },
  zenon: { src: zenonArt, objectPosition: "50% 50%" },
  kaidojin: { src: kaidojinArt, objectPosition: "50% 50%" },
};
