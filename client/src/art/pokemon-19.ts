// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import cryogonalArt from "../assets/cryogonal-art.webp";
import shelmetArt from "../assets/shelmet-art.webp";
import accelgorArt from "../assets/accelgor-art.webp";
import stunfiskArt from "../assets/stunfisk-art.webp";
import gstunfiskArt from "../assets/gstunfisk-art.webp";
import hydreigonArt from "../assets/hydreigon-art.webp";
import larvestaArt from "../assets/larvesta-art.webp";
import volcaronaArt from "../assets/volcarona-art.webp";
import cobalionArt from "../assets/cobalion-art.webp";
import virizionArt from "../assets/virizion-art.webp";
import thundurusArt from "../assets/thundurus-art.webp";
import mienfooArt from "../assets/mienfoo-art.webp";
import mienshaoArt from "../assets/mienshao-art.webp";
import druddigonArt from "../assets/druddigon-art.webp";
import golettArt from "../assets/golett-art.webp";
import golurkArt from "../assets/golurk-art.webp";
import pawniardArt from "../assets/pawniard-art.webp";
import bisharpArt from "../assets/bisharp-art.webp";
import kingambitArt from "../assets/kingambit-art.webp";
import bouffalantArt from "../assets/bouffalant-art.webp";
import ruffletArt from "../assets/rufflet-art.webp";
import braviaryArt from "../assets/braviary-art.webp";
import hbraviaryArt from "../assets/hbraviary-art.webp";
import vullabyArt from "../assets/vullaby-art.webp";
import mandibuzzArt from "../assets/mandibuzz-art.webp";
import heatmorArt from "../assets/heatmor-art.webp";
import durantArt from "../assets/durant-art.webp";
import deinoArt from "../assets/deino-art.webp";
import zweilousArt from "../assets/jiheddo-art-v1.webp"; // 2026-12-19: 写真参考の新絵（きのみの森）、embedded登録

export const ART: Record<string, { src: string; objectPosition: string }> = {
  cryogonal: { src: cryogonalArt, objectPosition: "50% 50%" },
  shelmet: { src: shelmetArt, objectPosition: "50% 50%" },
  accelgor: { src: accelgorArt, objectPosition: "50% 50%" },
  stunfisk: { src: stunfiskArt, objectPosition: "50% 50%" },
  gstunfisk: { src: gstunfiskArt, objectPosition: "50% 50%" },
  hydreigon: { src: hydreigonArt, objectPosition: "50% 50%" },
  larvesta: { src: larvestaArt, objectPosition: "50% 50%" },
  volcarona: { src: volcaronaArt, objectPosition: "50% 50%" },
  cobalion: { src: cobalionArt, objectPosition: "50% 50%" },
  virizion: { src: virizionArt, objectPosition: "50% 50%" },
  thundurus: { src: thundurusArt, objectPosition: "50% 50%" },
  mienfoo: { src: mienfooArt, objectPosition: "50% 50%" },
  mienshao: { src: mienshaoArt, objectPosition: "50% 50%" },
  druddigon: { src: druddigonArt, objectPosition: "50% 50%" },
  golett: { src: golettArt, objectPosition: "50% 50%" },
  golurk: { src: golurkArt, objectPosition: "50% 50%" },
  pawniard: { src: pawniardArt, objectPosition: "50% 50%" },
  bisharp: { src: bisharpArt, objectPosition: "50% 50%" },
  kingambit: { src: kingambitArt, objectPosition: "50% 50%" },
  bouffalant: { src: bouffalantArt, objectPosition: "50% 50%" },
  rufflet: { src: ruffletArt, objectPosition: "50% 50%" },
  braviary: { src: braviaryArt, objectPosition: "50% 50%" },
  hbraviary: { src: hbraviaryArt, objectPosition: "50% 50%" },
  vullaby: { src: vullabyArt, objectPosition: "50% 50%" },
  mandibuzz: { src: mandibuzzArt, objectPosition: "50% 50%" },
  heatmor: { src: heatmorArt, objectPosition: "50% 50%" },
  durant: { src: durantArt, objectPosition: "50% 50%" },
  deino: { src: deinoArt, objectPosition: "50% 50%" },
  zweilous: { src: zweilousArt, objectPosition: "50% 50%" },
};
