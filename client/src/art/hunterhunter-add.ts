// ハンターハンター追加（+50）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import mitohxhArt from "../assets/mitohxh-art.webp";
import dwunArt from "../assets/dwun-art.webp";
import listArt from "../assets/list-art.webp";
import elenaArt from "../assets/elena-art.webp";
import etaArt from "../assets/eta-art.webp";
import batteraArt from "../assets/battera-art.webp";
import nickesArt from "../assets/nickes-art.webp";
import puhatArt from "../assets/puhat-art.webp";
import tsuboneArt from "../assets/tsubone-art.webp";
import amaneArt from "../assets/amane-art.webp";
import bodoroArt from "../assets/bodoro-art.webp";
import geretaArt from "../assets/gereta-art.webp";
import coccoArt from "../assets/cocco-art.webp";
import squalaArt from "../assets/squala-art.webp";
import zenjiArt from "../assets/zenji-art.webp";
import yamainuArt from "../assets/yamainu-art.webp";
import mimizuArt from "../assets/mimizu-art.webp";
import yamaarashiArt from "../assets/yamaarashi-art.webp";
import hiruArt from "../assets/hiru-art.webp";
import fukurouArt from "../assets/fukurou-art.webp";
import peggyArt from "../assets/peggy-art.webp";
import brovudaArt from "../assets/brovuda-art.webp";
import flutterArt from "../assets/flutter-art.webp";
import yunjuArt from "../assets/yunju-art.webp";
import koalaantArt from "../assets/koalaant-art.webp";
import shimanoArt from "../assets/shimano-art.webp";
import tsubeppaArt from "../assets/tsubeppa-art.webp";
import tysonArt from "../assets/tyson-art.webp";
import luzurusArt from "../assets/luzurus-art.webp";
import salesaleArt from "../assets/salesale-art.webp";
import momozeArt from "../assets/momoze-art.webp";
import marayamArt from "../assets/marayam-art.webp";
import wobleArt from "../assets/woble-art.webp";
import oitoArt from "../assets/oito-art.webp";
import saiyuArt from "../assets/saiyu-art.webp";
import cluckArt from "../assets/cluck-art.webp";
import mahaArt from "../assets/maha-art.webp";
import nanikaArt from "../assets/nanika-art.webp";
import bizeffArt from "../assets/bizeff-art.webp";
import linssenArt from "../assets/linssen-art.webp";
import beyondArt from "../assets/beyond-art.webp";
import donfreecssArt from "../assets/donfreecss-art.webp";
import abeArt from "../assets/abe-art.webp";
import konArt from "../assets/kon-art.webp";
import diegogArt from "../assets/diegog-art.webp";
import sedokanArt from "../assets/sedokan-art.webp";
import bendotArt from "../assets/bendot-art.webp";
import majitaniArt from "../assets/majitani-art.webp";
import johnessArt from "../assets/johness-art.webp";
import nicoleArt from "../assets/nicole-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  mitohxh: { src: mitohxhArt, objectPosition: "50% 50%" },
  dwun: { src: dwunArt, objectPosition: "50% 50%" },
  list: { src: listArt, objectPosition: "50% 50%" },
  elena: { src: elenaArt, objectPosition: "50% 50%" },
  eta: { src: etaArt, objectPosition: "50% 50%" },
  battera: { src: batteraArt, objectPosition: "50% 50%" },
  nickes: { src: nickesArt, objectPosition: "50% 50%" },
  puhat: { src: puhatArt, objectPosition: "50% 50%" },
  tsubone: { src: tsuboneArt, objectPosition: "50% 50%" },
  amane: { src: amaneArt, objectPosition: "50% 50%" },
  bodoro: { src: bodoroArt, objectPosition: "50% 50%" },
  gereta: { src: geretaArt, objectPosition: "50% 50%" },
  cocco: { src: coccoArt, objectPosition: "50% 50%" },
  squala: { src: squalaArt, objectPosition: "50% 50%" },
  zenji: { src: zenjiArt, objectPosition: "50% 50%" },
  yamainu: { src: yamainuArt, objectPosition: "50% 50%" },
  mimizu: { src: mimizuArt, objectPosition: "50% 50%" },
  yamaarashi: { src: yamaarashiArt, objectPosition: "50% 50%" },
  hiru: { src: hiruArt, objectPosition: "50% 50%" },
  fukurou: { src: fukurouArt, objectPosition: "50% 50%" },
  peggy: { src: peggyArt, objectPosition: "50% 50%" },
  brovuda: { src: brovudaArt, objectPosition: "50% 50%" },
  flutter: { src: flutterArt, objectPosition: "50% 50%" },
  yunju: { src: yunjuArt, objectPosition: "50% 50%" },
  koalaant: { src: koalaantArt, objectPosition: "50% 50%" },
  shimano: { src: shimanoArt, objectPosition: "50% 50%" },
  tsubeppa: { src: tsubeppaArt, objectPosition: "50% 50%" },
  tyson: { src: tysonArt, objectPosition: "50% 50%" },
  luzurus: { src: luzurusArt, objectPosition: "50% 50%" },
  salesale: { src: salesaleArt, objectPosition: "50% 50%" },
  momoze: { src: momozeArt, objectPosition: "50% 50%" },
  marayam: { src: marayamArt, objectPosition: "50% 50%" },
  woble: { src: wobleArt, objectPosition: "50% 50%" },
  oito: { src: oitoArt, objectPosition: "50% 50%" },
  saiyu: { src: saiyuArt, objectPosition: "50% 50%" },
  cluck: { src: cluckArt, objectPosition: "50% 50%" },
  maha: { src: mahaArt, objectPosition: "50% 50%" },
  nanika: { src: nanikaArt, objectPosition: "50% 50%" },
  bizeff: { src: bizeffArt, objectPosition: "50% 50%" },
  linssen: { src: linssenArt, objectPosition: "50% 50%" },
  beyond: { src: beyondArt, objectPosition: "50% 50%" },
  donfreecss: { src: donfreecssArt, objectPosition: "50% 50%" },
  abe: { src: abeArt, objectPosition: "50% 50%" },
  kon: { src: konArt, objectPosition: "50% 50%" },
  diegog: { src: diegogArt, objectPosition: "50% 50%" },
  sedokan: { src: sedokanArt, objectPosition: "50% 50%" },
  bendot: { src: bendotArt, objectPosition: "50% 50%" },
  majitani: { src: majitaniArt, objectPosition: "50% 50%" },
  johness: { src: johnessArt, objectPosition: "50% 50%" },
  nicole: { src: nicoleArt, objectPosition: "50% 50%" },
};
