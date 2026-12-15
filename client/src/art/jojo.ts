// ジョジョの奇妙な冒険のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import jonathanArt from "../assets/jonathan-art.webp";
import speedwagonArt from "../assets/speedwagon-art.webp";
import zeppeliArt from "../assets/zeppeli-art.webp";
import dio1Art from "../assets/dio1-art.webp";
import josephArt from "../assets/joseph-art.webp";
import caesarArt from "../assets/caesar-art.webp";
import lisaArt from "../assets/lisa-art.webp";
import stroheimArt from "../assets/stroheim-art.webp";
import karsArt from "../assets/kars-art.webp";
import esidisiArt from "../assets/esidisi-art.webp";
import wamuuArt from "../assets/wamuu-art.webp";
import polnareffArt from "../assets/polnareff-art.webp";
import avdolArt from "../assets/avdol-art.webp";
import iggyArt from "../assets/iggy-art.webp";
import dio3Art from "../assets/dio3-art.webp";
import vanillaArt from "../assets/vanilla-art.webp";
import holhorseArt from "../assets/holhorse-art.webp";
import ndoulArt from "../assets/ndoul-art.webp";
import mariahArt from "../assets/mariah-art.webp";
import petshopArt from "../assets/petshop-art.webp";
import josukeArt from "../assets/josuke-art.webp";
import okuyasuArt from "../assets/okuyasu-art.webp";
import koichiArt from "../assets/koichi-art.webp";
import rohanArt from "../assets/rohan-art.webp";
import kiraArt from "../assets/kira-art.webp";
import yukakoArt from "../assets/yukako-art.webp";
import shigechiArt from "../assets/shigechi-art.webp";
import ayaArt from "../assets/aya-art.webp";
import mikitakaArt from "../assets/mikitaka-art.webp";
import angelojojoArt from "../assets/angelojojo-art.webp";
import keichoArt from "../assets/keicho-art.webp";
import tonioArt from "../assets/tonio-art.webp";
import hazamadaArt from "../assets/hazamada-art.webp";
import akiraArt from "../assets/akira-art.webp";
import giornoArt from "../assets/giorno-art.webp";
import bucciaratiArt from "../assets/bucciarati-art.webp";
import abbacchioArt from "../assets/abbacchio-art.webp";
import mistaArt from "../assets/mista-art.webp";
import naranciaArt from "../assets/narancia-art.webp";
import fugoArt from "../assets/fugo-art.webp";
import trishArt from "../assets/trish-art.webp";
import diavoloArt from "../assets/diavolo-art.webp";
import doppioArt from "../assets/doppio-art.webp";
import polpoArt from "../assets/polpo-art.webp";
import prosciuttoArt from "../assets/prosciutto-art.webp";
import risottoArt from "../assets/risotto-art.webp";
import cioccolataArt from "../assets/cioccolata-art.webp";
import jolyneArt from "../assets/jolyne-art.webp";
import ermesArt from "../assets/ermes-art.webp";
import ffArt from "../assets/ff-art.webp";
import anasuiArt from "../assets/anasui-art.webp";
import weatherArt from "../assets/weather-art.webp";
import pucciArt from "../assets/pucci-art.webp";
import emporioArt from "../assets/emporio-art.webp";
import johnnyArt from "../assets/johnny-art.webp";
import gyroArt from "../assets/gyro-art.webp";
import valentineArt from "../assets/valentine-art.webp";
import diegoArt from "../assets/diego-art.webp";
import hotpantsArt from "../assets/hotpants-art.webp";
import wekapipoArt from "../assets/wekapipo-art.webp";
import josuke8Art from "../assets/josuke8-art.webp";
import yasuhoArt from "../assets/yasuho-art.webp";
import jobinArt from "../assets/jobin-art.webp";
import tooruArt from "../assets/tooru-art.webp";
import mamezukuArt from "../assets/mamezuku-art.webp";
import jodioArt from "../assets/jodio-art.webp";
import dragonaArt from "../assets/dragona-art.webp";
import pacoArt from "../assets/paco-art.webp";
import usagijojoArt from "../assets/usagijojo-art.webp";
import charmingmanArt from "../assets/charmingman-art.webp";
import tarkusArt from "../assets/tarkus-art.webp";
import brufordArt from "../assets/bruford-art.webp";
import direArt from "../assets/dire-art.webp";
import straizoArt from "../assets/straizo-art.webp";
import santanaArt from "../assets/santana-art.webp";
import darbyArt from "../assets/darby-art.webp";
import tdarbyArt from "../assets/tdarby-art.webp";
import alessiArt from "../assets/alessi-art.webp";
import oingoArt from "../assets/oingo-art.webp";
import boingoArt from "../assets/boingo-art.webp";
import midlerArt from "../assets/midler-art.webp";
import enyaArt from "../assets/enya-art.webp";
import jgeilArt from "../assets/jgeil-art.webp";
import rubberArt from "../assets/rubber-art.webp";
import kenzoArt from "../assets/kenzo-art.webp";
import guccioArt from "../assets/guccio-art.webp";
import rikielArt from "../assets/rikiel-art.webp";
import versusArt from "../assets/versus-art.webp";
import ghiaccioArt from "../assets/ghiaccio-art.webp";
import meloneArt from "../assets/melone-art.webp";
import pesciArt from "../assets/pesci-art.webp";
import seccoArt from "../assets/secco-art.webp";
import lucyArt from "../assets/lucy-art.webp";
import ringoArt from "../assets/ringo-art.webp";
import sandmanArt from "../assets/sandman-art.webp";
import joshuArt from "../assets/joshu-art.webp";
import kaatoArt from "../assets/kaato-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  jonathan: { src: jonathanArt, objectPosition: "50% 50%" },
  speedwagon: { src: speedwagonArt, objectPosition: "50% 50%" },
  zeppeli: { src: zeppeliArt, objectPosition: "50% 50%" },
  dio1: { src: dio1Art, objectPosition: "50% 50%" },
  joseph: { src: josephArt, objectPosition: "50% 50%" },
  caesar: { src: caesarArt, objectPosition: "50% 50%" },
  lisa: { src: lisaArt, objectPosition: "50% 50%" },
  stroheim: { src: stroheimArt, objectPosition: "50% 50%" },
  kars: { src: karsArt, objectPosition: "50% 50%" },
  esidisi: { src: esidisiArt, objectPosition: "50% 50%" },
  wamuu: { src: wamuuArt, objectPosition: "50% 50%" },
  polnareff: { src: polnareffArt, objectPosition: "50% 50%" },
  avdol: { src: avdolArt, objectPosition: "50% 50%" },
  iggy: { src: iggyArt, objectPosition: "50% 50%" },
  dio3: { src: dio3Art, objectPosition: "50% 50%" },
  vanilla: { src: vanillaArt, objectPosition: "50% 50%" },
  holhorse: { src: holhorseArt, objectPosition: "50% 50%" },
  ndoul: { src: ndoulArt, objectPosition: "50% 50%" },
  mariah: { src: mariahArt, objectPosition: "50% 50%" },
  petshop: { src: petshopArt, objectPosition: "50% 50%" },
  josuke: { src: josukeArt, objectPosition: "50% 50%" },
  okuyasu: { src: okuyasuArt, objectPosition: "50% 50%" },
  koichi: { src: koichiArt, objectPosition: "50% 50%" },
  rohan: { src: rohanArt, objectPosition: "50% 50%" },
  kira: { src: kiraArt, objectPosition: "50% 50%" },
  yukako: { src: yukakoArt, objectPosition: "50% 50%" },
  shigechi: { src: shigechiArt, objectPosition: "50% 50%" },
  aya: { src: ayaArt, objectPosition: "50% 50%" },
  mikitaka: { src: mikitakaArt, objectPosition: "50% 50%" },
  angelojojo: { src: angelojojoArt, objectPosition: "50% 50%" },
  keicho: { src: keichoArt, objectPosition: "50% 50%" },
  tonio: { src: tonioArt, objectPosition: "50% 50%" },
  hazamada: { src: hazamadaArt, objectPosition: "50% 50%" },
  akira: { src: akiraArt, objectPosition: "50% 50%" },
  giorno: { src: giornoArt, objectPosition: "50% 50%" },
  bucciarati: { src: bucciaratiArt, objectPosition: "50% 50%" },
  abbacchio: { src: abbacchioArt, objectPosition: "50% 50%" },
  mista: { src: mistaArt, objectPosition: "50% 50%" },
  narancia: { src: naranciaArt, objectPosition: "50% 50%" },
  fugo: { src: fugoArt, objectPosition: "50% 50%" },
  trish: { src: trishArt, objectPosition: "50% 50%" },
  diavolo: { src: diavoloArt, objectPosition: "50% 50%" },
  doppio: { src: doppioArt, objectPosition: "50% 50%" },
  polpo: { src: polpoArt, objectPosition: "50% 50%" },
  prosciutto: { src: prosciuttoArt, objectPosition: "50% 50%" },
  risotto: { src: risottoArt, objectPosition: "50% 50%" },
  cioccolata: { src: cioccolataArt, objectPosition: "50% 50%" },
  jolyne: { src: jolyneArt, objectPosition: "50% 50%" },
  ermes: { src: ermesArt, objectPosition: "50% 50%" },
  ff: { src: ffArt, objectPosition: "50% 50%" },
  anasui: { src: anasuiArt, objectPosition: "50% 50%" },
  weather: { src: weatherArt, objectPosition: "50% 50%" },
  pucci: { src: pucciArt, objectPosition: "50% 50%" },
  emporio: { src: emporioArt, objectPosition: "50% 50%" },
  johnny: { src: johnnyArt, objectPosition: "50% 50%" },
  gyro: { src: gyroArt, objectPosition: "50% 50%" },
  valentine: { src: valentineArt, objectPosition: "50% 50%" },
  diego: { src: diegoArt, objectPosition: "50% 50%" },
  hotpants: { src: hotpantsArt, objectPosition: "50% 50%" },
  wekapipo: { src: wekapipoArt, objectPosition: "50% 50%" },
  josuke8: { src: josuke8Art, objectPosition: "50% 50%" },
  yasuho: { src: yasuhoArt, objectPosition: "50% 50%" },
  jobin: { src: jobinArt, objectPosition: "50% 50%" },
  tooru: { src: tooruArt, objectPosition: "50% 50%" },
  mamezuku: { src: mamezukuArt, objectPosition: "50% 50%" },
  jodio: { src: jodioArt, objectPosition: "50% 50%" },
  dragona: { src: dragonaArt, objectPosition: "50% 50%" },
  paco: { src: pacoArt, objectPosition: "50% 50%" },
  usagijojo: { src: usagijojoArt, objectPosition: "50% 50%" },
  charmingman: { src: charmingmanArt, objectPosition: "50% 50%" },
  tarkus: { src: tarkusArt, objectPosition: "50% 50%" },
  bruford: { src: brufordArt, objectPosition: "50% 50%" },
  dire: { src: direArt, objectPosition: "50% 50%" },
  straizo: { src: straizoArt, objectPosition: "50% 50%" },
  santana: { src: santanaArt, objectPosition: "50% 50%" },
  darby: { src: darbyArt, objectPosition: "50% 50%" },
  tdarby: { src: tdarbyArt, objectPosition: "50% 50%" },
  alessi: { src: alessiArt, objectPosition: "50% 50%" },
  oingo: { src: oingoArt, objectPosition: "50% 50%" },
  boingo: { src: boingoArt, objectPosition: "50% 50%" },
  midler: { src: midlerArt, objectPosition: "50% 50%" },
  enya: { src: enyaArt, objectPosition: "50% 50%" },
  jgeil: { src: jgeilArt, objectPosition: "50% 50%" },
  rubber: { src: rubberArt, objectPosition: "50% 50%" },
  kenzo: { src: kenzoArt, objectPosition: "50% 50%" },
  guccio: { src: guccioArt, objectPosition: "50% 50%" },
  rikiel: { src: rikielArt, objectPosition: "50% 50%" },
  versus: { src: versusArt, objectPosition: "50% 50%" },
  ghiaccio: { src: ghiaccioArt, objectPosition: "50% 50%" },
  melone: { src: meloneArt, objectPosition: "50% 50%" },
  pesci: { src: pesciArt, objectPosition: "50% 50%" },
  secco: { src: seccoArt, objectPosition: "50% 50%" },
  lucy: { src: lucyArt, objectPosition: "50% 50%" },
  ringo: { src: ringoArt, objectPosition: "50% 50%" },
  sandman: { src: sandmanArt, objectPosition: "50% 50%" },
  joshu: { src: joshuArt, objectPosition: "50% 50%" },
  kaato: { src: kaatoArt, objectPosition: "50% 50%" },
};
