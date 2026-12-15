// ハンターハンターのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import killuaArt from "../assets/killua-art.webp";
import kurapicaArt from "../assets/kurapica-art.webp";
import leorioArt from "../assets/leorio-art.webp";
import hisokaArt from "../assets/hisoka-art.webp";
import illumiArt from "../assets/illumi-art.webp";
import chrolloArt from "../assets/chrollo-art.webp";
import feitanArt from "../assets/feitan-art.webp";
import machiArt from "../assets/machi-art.webp";
import shalnarkArt from "../assets/shalnark-art.webp";
import phinksArt from "../assets/phinks-art.webp";
import franklinArt from "../assets/franklin-art.webp";
import shizukuArt from "../assets/shizuku-art.webp";
import pakunodaArt from "../assets/pakunoda-art.webp";
import uvoginArt from "../assets/uvogin-art.webp";
import nobunagahxhArt from "../assets/nobunagahxh-art.webp";
import bonolenovArt from "../assets/bonolenov-art.webp";
import kortopiArt from "../assets/kortopi-art.webp";
import meruemArt from "../assets/meruem-art.webp";
import pitouArt from "../assets/pitou-art.webp";
import poufArt from "../assets/pouf-art.webp";
import youpiArt from "../assets/youpi-art.webp";
import komugiArt from "../assets/komugi-art.webp";
import neteroArt from "../assets/netero-art.webp";
import biscuitArt from "../assets/biscuit-art.webp";
import wingArt from "../assets/wing-art.webp";
import zushiArt from "../assets/zushi-art.webp";
import gingArt from "../assets/ging-art.webp";
import kiteArt from "../assets/kite-art.webp";
import knovArt from "../assets/knov-art.webp";
import morauArt from "../assets/morau-art.webp";
import knuckleArt from "../assets/knuckle-art.webp";
import shootArt from "../assets/shoot-art.webp";
import palmArt from "../assets/palm-art.webp";
import ikalgoArt from "../assets/ikalgo-art.webp";
import meleoronArt from "../assets/meleoron-art.webp";
import welfinArt from "../assets/welfin-art.webp";
import coltArt from "../assets/colt-art.webp";
import zazanArt from "../assets/zazan-art.webp";
import leolArt from "../assets/leol-art.webp";
import cheetuArt from "../assets/cheetu-art.webp";
import antqueenArt from "../assets/antqueen-art.webp";
import silvaArt from "../assets/silva-art.webp";
import zenohxhArt from "../assets/zenohxh-art.webp";
import kikyoArt from "../assets/kikyo-art.webp";
import millukiArt from "../assets/milluki-art.webp";
import kallutoArt from "../assets/kalluto-art.webp";
import allukaArt from "../assets/alluka-art.webp";
import gotohArt from "../assets/gotoh-art.webp";
import canaryArt from "../assets/canary-art.webp";
import tonpaArt from "../assets/tonpa-art.webp";
import pokkleArt from "../assets/pokkle-art.webp";
import ponzuArt from "../assets/ponzu-art.webp";
import hanzohxhArt from "../assets/hanzohxh-art.webp";
import satotzArt from "../assets/satotz-art.webp";
import menchiArt from "../assets/menchi-art.webp";
import buharaArt from "../assets/buhara-art.webp";
import lippoArt from "../assets/lippo-art.webp";
import kastrohxhArt from "../assets/kastrohxh-art.webp";
import sadasoArt from "../assets/sadaso-art.webp";
import gidoArt from "../assets/gido-art.webp";
import rieveltArt from "../assets/rievelt-art.webp";
import zepileArt from "../assets/zepile-art.webp";
import senritsuArt from "../assets/senritsu-art.webp";
import bashoArt from "../assets/basho-art.webp";
import baiseArt from "../assets/baise-art.webp";
import dalzolleneArt from "../assets/dalzollene-art.webp";
import neonArt from "../assets/neon-art.webp";
import lightArt from "../assets/light-art.webp";
import tserriednichArt from "../assets/tserriednich-art.webp";
import benjaminArt from "../assets/benjamin-art.webp";
import cammilaArt from "../assets/cammila-art.webp";
import halkenburgArt from "../assets/halkenburg-art.webp";
import kachoArt from "../assets/kacho-art.webp";
import fugetsuArt from "../assets/fugetsu-art.webp";
import morenaArt from "../assets/morena-art.webp";
import hinrighArt from "../assets/hinrigh-art.webp";
import billArt from "../assets/bill-art.webp";
import thetaArt from "../assets/theta-art.webp";
import babimynaArt from "../assets/babimyna-art.webp";
import razorArt from "../assets/razor-art.webp";
import genthruArt from "../assets/genthru-art.webp";
import tsezgerraArt from "../assets/tsezgerra-art.webp";
import gorinuArt from "../assets/gorinu-art.webp";
import abenganeArt from "../assets/abengane-art.webp";
import binoltArt from "../assets/binolt-art.webp";
import subArt from "../assets/sub-art.webp";
import baraArt from "../assets/bara-art.webp";
import amoriArt from "../assets/amori-art.webp";
import geruArt from "../assets/geru-art.webp";
import paristonArt from "../assets/pariston-art.webp";
import cheadleArt from "../assets/cheadle-art.webp";
import mizaistomArt from "../assets/mizaistom-art.webp";
import kanzaiArt from "../assets/kanzai-art.webp";
import sacchoArt from "../assets/saccho-art.webp";
import botobaiArt from "../assets/botobai-art.webp";
import gintaArt from "../assets/ginta-art.webp";
import pyonArt from "../assets/pyon-art.webp";
import rammotArt from "../assets/rammot-art.webp";
import beansArt from "../assets/beans-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  killua: { src: killuaArt, objectPosition: "50% 50%" },
  kurapica: { src: kurapicaArt, objectPosition: "50% 50%" },
  leorio: { src: leorioArt, objectPosition: "50% 50%" },
  hisoka: { src: hisokaArt, objectPosition: "50% 50%" },
  illumi: { src: illumiArt, objectPosition: "50% 50%" },
  chrollo: { src: chrolloArt, objectPosition: "50% 50%" },
  feitan: { src: feitanArt, objectPosition: "50% 50%" },
  machi: { src: machiArt, objectPosition: "50% 50%" },
  shalnark: { src: shalnarkArt, objectPosition: "50% 50%" },
  phinks: { src: phinksArt, objectPosition: "50% 50%" },
  franklin: { src: franklinArt, objectPosition: "50% 50%" },
  shizuku: { src: shizukuArt, objectPosition: "50% 50%" },
  pakunoda: { src: pakunodaArt, objectPosition: "50% 50%" },
  uvogin: { src: uvoginArt, objectPosition: "50% 50%" },
  nobunagahxh: { src: nobunagahxhArt, objectPosition: "50% 50%" },
  bonolenov: { src: bonolenovArt, objectPosition: "50% 50%" },
  kortopi: { src: kortopiArt, objectPosition: "50% 50%" },
  meruem: { src: meruemArt, objectPosition: "50% 50%" },
  pitou: { src: pitouArt, objectPosition: "50% 50%" },
  pouf: { src: poufArt, objectPosition: "50% 50%" },
  youpi: { src: youpiArt, objectPosition: "50% 50%" },
  komugi: { src: komugiArt, objectPosition: "50% 50%" },
  netero: { src: neteroArt, objectPosition: "50% 50%" },
  biscuit: { src: biscuitArt, objectPosition: "50% 50%" },
  wing: { src: wingArt, objectPosition: "50% 50%" },
  zushi: { src: zushiArt, objectPosition: "50% 50%" },
  ging: { src: gingArt, objectPosition: "50% 50%" },
  kite: { src: kiteArt, objectPosition: "50% 50%" },
  knov: { src: knovArt, objectPosition: "50% 50%" },
  morau: { src: morauArt, objectPosition: "50% 50%" },
  knuckle: { src: knuckleArt, objectPosition: "50% 50%" },
  shoot: { src: shootArt, objectPosition: "50% 50%" },
  palm: { src: palmArt, objectPosition: "50% 50%" },
  ikalgo: { src: ikalgoArt, objectPosition: "50% 50%" },
  meleoron: { src: meleoronArt, objectPosition: "50% 50%" },
  welfin: { src: welfinArt, objectPosition: "50% 50%" },
  colt: { src: coltArt, objectPosition: "50% 50%" },
  zazan: { src: zazanArt, objectPosition: "50% 50%" },
  leol: { src: leolArt, objectPosition: "50% 50%" },
  cheetu: { src: cheetuArt, objectPosition: "50% 50%" },
  antqueen: { src: antqueenArt, objectPosition: "50% 50%" },
  silva: { src: silvaArt, objectPosition: "50% 50%" },
  zenohxh: { src: zenohxhArt, objectPosition: "50% 50%" },
  kikyo: { src: kikyoArt, objectPosition: "50% 50%" },
  milluki: { src: millukiArt, objectPosition: "50% 50%" },
  kalluto: { src: kallutoArt, objectPosition: "50% 50%" },
  alluka: { src: allukaArt, objectPosition: "50% 50%" },
  gotoh: { src: gotohArt, objectPosition: "50% 50%" },
  canary: { src: canaryArt, objectPosition: "50% 50%" },
  tonpa: { src: tonpaArt, objectPosition: "50% 50%" },
  pokkle: { src: pokkleArt, objectPosition: "50% 50%" },
  ponzu: { src: ponzuArt, objectPosition: "50% 50%" },
  hanzohxh: { src: hanzohxhArt, objectPosition: "50% 50%" },
  satotz: { src: satotzArt, objectPosition: "50% 50%" },
  menchi: { src: menchiArt, objectPosition: "50% 50%" },
  buhara: { src: buharaArt, objectPosition: "50% 50%" },
  lippo: { src: lippoArt, objectPosition: "50% 50%" },
  kastrohxh: { src: kastrohxhArt, objectPosition: "50% 50%" },
  sadaso: { src: sadasoArt, objectPosition: "50% 50%" },
  gido: { src: gidoArt, objectPosition: "50% 50%" },
  rievelt: { src: rieveltArt, objectPosition: "50% 50%" },
  zepile: { src: zepileArt, objectPosition: "50% 50%" },
  senritsu: { src: senritsuArt, objectPosition: "50% 50%" },
  basho: { src: bashoArt, objectPosition: "50% 50%" },
  baise: { src: baiseArt, objectPosition: "50% 50%" },
  dalzollene: { src: dalzolleneArt, objectPosition: "50% 50%" },
  neon: { src: neonArt, objectPosition: "50% 50%" },
  light: { src: lightArt, objectPosition: "50% 50%" },
  tserriednich: { src: tserriednichArt, objectPosition: "50% 50%" },
  benjamin: { src: benjaminArt, objectPosition: "50% 50%" },
  cammila: { src: cammilaArt, objectPosition: "50% 50%" },
  halkenburg: { src: halkenburgArt, objectPosition: "50% 50%" },
  kacho: { src: kachoArt, objectPosition: "50% 50%" },
  fugetsu: { src: fugetsuArt, objectPosition: "50% 50%" },
  morena: { src: morenaArt, objectPosition: "50% 50%" },
  hinrigh: { src: hinrighArt, objectPosition: "50% 50%" },
  bill: { src: billArt, objectPosition: "50% 50%" },
  theta: { src: thetaArt, objectPosition: "50% 50%" },
  babimyna: { src: babimynaArt, objectPosition: "50% 50%" },
  razor: { src: razorArt, objectPosition: "50% 50%" },
  genthru: { src: genthruArt, objectPosition: "50% 50%" },
  tsezgerra: { src: tsezgerraArt, objectPosition: "50% 50%" },
  gorinu: { src: gorinuArt, objectPosition: "50% 50%" },
  abengane: { src: abenganeArt, objectPosition: "50% 50%" },
  binolt: { src: binoltArt, objectPosition: "50% 50%" },
  sub: { src: subArt, objectPosition: "50% 50%" },
  bara: { src: baraArt, objectPosition: "50% 50%" },
  amori: { src: amoriArt, objectPosition: "50% 50%" },
  geru: { src: geruArt, objectPosition: "50% 50%" },
  pariston: { src: paristonArt, objectPosition: "50% 50%" },
  cheadle: { src: cheadleArt, objectPosition: "50% 50%" },
  mizaistom: { src: mizaistomArt, objectPosition: "50% 50%" },
  kanzai: { src: kanzaiArt, objectPosition: "50% 50%" },
  saccho: { src: sacchoArt, objectPosition: "50% 50%" },
  botobai: { src: botobaiArt, objectPosition: "50% 50%" },
  ginta: { src: gintaArt, objectPosition: "50% 50%" },
  pyon: { src: pyonArt, objectPosition: "50% 50%" },
  rammot: { src: rammotArt, objectPosition: "50% 50%" },
  beans: { src: beansArt, objectPosition: "50% 50%" },
};
