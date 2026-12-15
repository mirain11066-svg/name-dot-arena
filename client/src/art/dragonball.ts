// ドラゴンボールのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import gohanArt from "../assets/gohan-art.webp";
import gotenArt from "../assets/goten-art.webp";
import trunksArt from "../assets/trunks-art.webp";
import vegetaArt from "../assets/vegeta-art.webp";
import piccoloArt from "../assets/piccolo-art.webp";
import krillinArt from "../assets/krillin-art.webp";
import yamchaArt from "../assets/yamcha-art.webp";
import tenshinhanArt from "../assets/tenshinhan-art.webp";
import chiaotzuArt from "../assets/chiaotzu-art.webp";
import bulmaArt from "../assets/bulma-art.webp";
import chichiArt from "../assets/chichi-art.webp";
import roshiArt from "../assets/roshi-art.webp";
import lunchArt from "../assets/lunch-art.webp";
import oolongArt from "../assets/oolong-art.webp";
import puarArt from "../assets/puar-art.webp";
import gyumaoArt from "../assets/gyumao-art.webp";
import videlArt from "../assets/videl-art.webp";
import panArt from "../assets/pan-art.webp";
import braArt from "../assets/bra-art.webp";
import uubArt from "../assets/uub-art.webp";
import satanArt from "../assets/satan-art.webp";
import buuArt from "../assets/buu-art.webp";
import dendeArt from "../assets/dende-art.webp";
import popoArt from "../assets/popo-art.webp";
import karinArt from "../assets/karin-art.webp";
import kamiArt from "../assets/kami-art.webp";
import enmadbArt from "../assets/enmadb-art.webp";
import kaiouArt from "../assets/kaiou-art.webp";
import roukaiouArt from "../assets/roukaiou-art.webp";
import kaioshinArt from "../assets/kaioshin-art.webp";
import vegettoArt from "../assets/vegetto-art.webp";
import gogetaArt from "../assets/gogeta-art.webp";
import gotenksArt from "../assets/gotenks-art.webp";
import brolyArt from "../assets/broly-art.webp";
import paragusArt from "../assets/paragus-art.webp";
import coolerArt from "../assets/cooler-art.webp";
import turlesArt from "../assets/turles-art.webp";
import slugdbArt from "../assets/slugdb-art.webp";
import janembaArt from "../assets/janemba-art.webp";
import bojackArt from "../assets/bojack-art.webp";
import android8Art from "../assets/android8-art.webp";
import android16Art from "../assets/android16-art.webp";
import android17Art from "../assets/android17-art.webp";
import android18Art from "../assets/android18-art.webp";
import android19Art from "../assets/android19-art.webp";
import geroArt from "../assets/gero-art.webp";
import android21Art from "../assets/android21-art.webp";
import cellArt from "../assets/cell-art.webp";
import pilafArt from "../assets/pilaf-art.webp";
import shuArt from "../assets/shu-art.webp";
import maidbArt from "../assets/maidb-art.webp";
import taopaipaiArt from "../assets/taopaipai-art.webp";
import tsurusenninArt from "../assets/tsurusennin-art.webp";
import blackdbArt from "../assets/blackdb-art.webp";
import reddbArt from "../assets/reddb-art.webp";
import bluedbArt from "../assets/bluedb-art.webp";
import murasakiArt from "../assets/murasaki-art.webp";
import metallicArt from "../assets/metallic-art.webp";
import raditzArt from "../assets/raditz-art.webp";
import nappaArt from "../assets/nappa-art.webp";
import zarbonArt from "../assets/zarbon-art.webp";
import dodoriaArt from "../assets/dodoria-art.webp";
import ginyuArt from "../assets/ginyu-art.webp";
import recoomeArt from "../assets/recoome-art.webp";
import burterArt from "../assets/burter-art.webp";
import jeiceArt from "../assets/jeice-art.webp";
import guldoArt from "../assets/guldo-art.webp";
import cuiArt from "../assets/cui-art.webp";
import colddbArt from "../assets/colddb-art.webp";
import freezaArt from "../assets/freeza-art.webp";
import bardockArt from "../assets/bardock-art.webp";
import gineArt from "../assets/gine-art.webp";
import seripaArt from "../assets/seripa-art.webp";
import tomaArt from "../assets/toma-art.webp";
import beerusArt from "../assets/beerus-art.webp";
import whisArt from "../assets/whis-art.webp";
import champaArt from "../assets/champa-art.webp";
import vadosArt from "../assets/vados-art.webp";
import zenoArt from "../assets/zeno-art.webp";
import daishinkanArt from "../assets/daishinkan-art.webp";
import hitArt from "../assets/hit-art.webp";
import cabbaArt from "../assets/cabba-art.webp";
import cauliflaArt from "../assets/caulifla-art.webp";
import kaleArt from "../assets/kale-art.webp";
import frostArt from "../assets/frost-art.webp";
import botamoArt from "../assets/botamo-art.webp";
import magettaArt from "../assets/magetta-art.webp";
import jirenArt from "../assets/jiren-art.webp";
import toppoArt from "../assets/toppo-art.webp";
import dyspoArt from "../assets/dyspo-art.webp";
import gowasuArt from "../assets/gowasu-art.webp";
import zamasuArt from "../assets/zamasu-art.webp";
import gokublackArt from "../assets/gokublack-art.webp";
import fusedzamasuArt from "../assets/fusedzamasu-art.webp";
import moroArt from "../assets/moro-art.webp";
import meerusArt from "../assets/meerus-art.webp";
import granolahArt from "../assets/granolah-art.webp";
import elecArt from "../assets/elec-art.webp";
import cheelaiArt from "../assets/cheelai-art.webp";
import lemoArt from "../assets/lemo-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  gohan: { src: gohanArt, objectPosition: "50% 50%" },
  goten: { src: gotenArt, objectPosition: "50% 50%" },
  trunks: { src: trunksArt, objectPosition: "50% 50%" },
  vegeta: { src: vegetaArt, objectPosition: "50% 50%" },
  piccolo: { src: piccoloArt, objectPosition: "50% 50%" },
  krillin: { src: krillinArt, objectPosition: "50% 50%" },
  yamcha: { src: yamchaArt, objectPosition: "50% 50%" },
  tenshinhan: { src: tenshinhanArt, objectPosition: "50% 50%" },
  chiaotzu: { src: chiaotzuArt, objectPosition: "50% 50%" },
  bulma: { src: bulmaArt, objectPosition: "50% 50%" },
  chichi: { src: chichiArt, objectPosition: "50% 50%" },
  roshi: { src: roshiArt, objectPosition: "50% 50%" },
  lunch: { src: lunchArt, objectPosition: "50% 50%" },
  oolong: { src: oolongArt, objectPosition: "50% 50%" },
  puar: { src: puarArt, objectPosition: "50% 50%" },
  gyumao: { src: gyumaoArt, objectPosition: "50% 50%" },
  videl: { src: videlArt, objectPosition: "50% 50%" },
  pan: { src: panArt, objectPosition: "50% 50%" },
  bra: { src: braArt, objectPosition: "50% 50%" },
  uub: { src: uubArt, objectPosition: "50% 50%" },
  satan: { src: satanArt, objectPosition: "50% 50%" },
  buu: { src: buuArt, objectPosition: "50% 50%" },
  dende: { src: dendeArt, objectPosition: "50% 50%" },
  popo: { src: popoArt, objectPosition: "50% 50%" },
  karin: { src: karinArt, objectPosition: "50% 50%" },
  kami: { src: kamiArt, objectPosition: "50% 50%" },
  enmadb: { src: enmadbArt, objectPosition: "50% 50%" },
  kaiou: { src: kaiouArt, objectPosition: "50% 50%" },
  roukaiou: { src: roukaiouArt, objectPosition: "50% 50%" },
  kaioshin: { src: kaioshinArt, objectPosition: "50% 50%" },
  vegetto: { src: vegettoArt, objectPosition: "50% 50%" },
  gogeta: { src: gogetaArt, objectPosition: "50% 50%" },
  gotenks: { src: gotenksArt, objectPosition: "50% 50%" },
  broly: { src: brolyArt, objectPosition: "50% 50%" },
  paragus: { src: paragusArt, objectPosition: "50% 50%" },
  cooler: { src: coolerArt, objectPosition: "50% 50%" },
  turles: { src: turlesArt, objectPosition: "50% 50%" },
  slugdb: { src: slugdbArt, objectPosition: "50% 50%" },
  janemba: { src: janembaArt, objectPosition: "50% 50%" },
  bojack: { src: bojackArt, objectPosition: "50% 50%" },
  android8: { src: android8Art, objectPosition: "50% 50%" },
  android16: { src: android16Art, objectPosition: "50% 50%" },
  android17: { src: android17Art, objectPosition: "50% 50%" },
  android18: { src: android18Art, objectPosition: "50% 50%" },
  android19: { src: android19Art, objectPosition: "50% 50%" },
  gero: { src: geroArt, objectPosition: "50% 50%" },
  android21: { src: android21Art, objectPosition: "50% 50%" },
  cell: { src: cellArt, objectPosition: "50% 50%" },
  pilaf: { src: pilafArt, objectPosition: "50% 50%" },
  shu: { src: shuArt, objectPosition: "50% 50%" },
  maidb: { src: maidbArt, objectPosition: "50% 50%" },
  taopaipai: { src: taopaipaiArt, objectPosition: "50% 50%" },
  tsurusennin: { src: tsurusenninArt, objectPosition: "50% 50%" },
  blackdb: { src: blackdbArt, objectPosition: "50% 50%" },
  reddb: { src: reddbArt, objectPosition: "50% 50%" },
  bluedb: { src: bluedbArt, objectPosition: "50% 50%" },
  murasaki: { src: murasakiArt, objectPosition: "50% 50%" },
  metallic: { src: metallicArt, objectPosition: "50% 50%" },
  raditz: { src: raditzArt, objectPosition: "50% 50%" },
  nappa: { src: nappaArt, objectPosition: "50% 50%" },
  zarbon: { src: zarbonArt, objectPosition: "50% 50%" },
  dodoria: { src: dodoriaArt, objectPosition: "50% 50%" },
  ginyu: { src: ginyuArt, objectPosition: "50% 50%" },
  recoome: { src: recoomeArt, objectPosition: "50% 50%" },
  burter: { src: burterArt, objectPosition: "50% 50%" },
  jeice: { src: jeiceArt, objectPosition: "50% 50%" },
  guldo: { src: guldoArt, objectPosition: "50% 50%" },
  cui: { src: cuiArt, objectPosition: "50% 50%" },
  colddb: { src: colddbArt, objectPosition: "50% 50%" },
  freeza: { src: freezaArt, objectPosition: "50% 50%" },
  bardock: { src: bardockArt, objectPosition: "50% 50%" },
  gine: { src: gineArt, objectPosition: "50% 50%" },
  seripa: { src: seripaArt, objectPosition: "50% 50%" },
  toma: { src: tomaArt, objectPosition: "50% 50%" },
  beerus: { src: beerusArt, objectPosition: "50% 50%" },
  whis: { src: whisArt, objectPosition: "50% 50%" },
  champa: { src: champaArt, objectPosition: "50% 50%" },
  vados: { src: vadosArt, objectPosition: "50% 50%" },
  zeno: { src: zenoArt, objectPosition: "50% 50%" },
  daishinkan: { src: daishinkanArt, objectPosition: "50% 50%" },
  hit: { src: hitArt, objectPosition: "50% 50%" },
  cabba: { src: cabbaArt, objectPosition: "50% 50%" },
  caulifla: { src: cauliflaArt, objectPosition: "50% 50%" },
  kale: { src: kaleArt, objectPosition: "50% 50%" },
  frost: { src: frostArt, objectPosition: "50% 50%" },
  botamo: { src: botamoArt, objectPosition: "50% 50%" },
  magetta: { src: magettaArt, objectPosition: "50% 50%" },
  jiren: { src: jirenArt, objectPosition: "50% 50%" },
  toppo: { src: toppoArt, objectPosition: "50% 50%" },
  dyspo: { src: dyspoArt, objectPosition: "50% 50%" },
  gowasu: { src: gowasuArt, objectPosition: "50% 50%" },
  zamasu: { src: zamasuArt, objectPosition: "50% 50%" },
  gokublack: { src: gokublackArt, objectPosition: "50% 50%" },
  fusedzamasu: { src: fusedzamasuArt, objectPosition: "50% 50%" },
  moro: { src: moroArt, objectPosition: "50% 50%" },
  meerus: { src: meerusArt, objectPosition: "50% 50%" },
  granolah: { src: granolahArt, objectPosition: "50% 50%" },
  elec: { src: elecArt, objectPosition: "50% 50%" },
  cheelai: { src: cheelaiArt, objectPosition: "50% 50%" },
  lemo: { src: lemoArt, objectPosition: "50% 50%" },
};
