// 不滅のあなたへのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import fushiArt from "../assets/fushi-art.webp";
import joanneArt from "../assets/joanne-art.webp";
import marchArt from "../assets/march-art.webp";
import paronaArt from "../assets/parona-art.webp";
import pioranArt from "../assets/pioran-art.webp";
import guguArt from "../assets/gugu-art.webp";
import reenArt from "../assets/reen-art.webp";
import shinfumetsuArt from "../assets/shinfumetsu-art.webp";
import onigumaArt from "../assets/oniguma-art.webp";
import hayaseArt from "../assets/hayase-art.webp";
import kahakuArt from "../assets/kahaku-art.webp";
import hisameArt from "../assets/hisame-art.webp";
import tonariArt from "../assets/tonari-art.webp";
import sandelArt from "../assets/sandel-art.webp";
import miaArt from "../assets/mia-art.webp";
import uroiArt from "../assets/uroi-art.webp";
import fuunaArt from "../assets/fuuna-art.webp";
import takunahaArt from "../assets/takunaha-art.webp";
import observerArt from "../assets/observer-art.webp";
import knockerArt from "../assets/knocker-art.webp";
import bonshenArt from "../assets/bonshen-art.webp";
import messarArt from "../assets/messar-art.webp";
import almeArt from "../assets/alme-art.webp";
import camArt from "../assets/cam-art.webp";
import todoArt from "../assets/todo-art.webp";
import ekoArt from "../assets/eko-art.webp";
import mizuhaArt from "../assets/mizuha-art.webp";
import hannaArt from "../assets/hanna-art.webp";
import yukiArt from "../assets/yuki-art.webp";
import aokiArt from "../assets/aoki-art.webp";
import mimoriArt from "../assets/mimori-art.webp";
import kaiArt from "../assets/kai-art.webp";
import hyloArt from "../assets/hylo-art.webp";
import serafumetsuArt from "../assets/serafumetsu-art.webp";
import isakuArt from "../assets/isaku-art.webp";
import fushibearArt from "../assets/fushibear-art.webp";
import fushimarchArt from "../assets/fushimarch-art.webp";
import fushiguguArt from "../assets/fushigugu-art.webp";
import fushipioranArt from "../assets/fushipioran-art.webp";
import fushitonariArt from "../assets/fushitonari-art.webp";
import fushimoleArt from "../assets/fushimole-art.webp";
import fushifishArt from "../assets/fushifish-art.webp";
import fushibirdArt from "../assets/fushibird-art.webp";
import fushihorseArt from "../assets/fushihorse-art.webp";
import fushicrabArt from "../assets/fushicrab-art.webp";
import fushisnakeArt from "../assets/fushisnake-art.webp";
import fushiboarArt from "../assets/fushiboar-art.webp";
import fushideerArt from "../assets/fushideer-art.webp";
import fushicatArt from "../assets/fushicat-art.webp";
import fushidogArt from "../assets/fushidog-art.webp";
import knockercoreArt from "../assets/knockercore-art.webp";
import guardiansArt from "../assets/guardians-art.webp";
import oyajiArt from "../assets/oyaji-art.webp";
import orbArt from "../assets/orb-art.webp";
import fushiparonaArt from "../assets/fushiparona-art.webp";
import fushikahakuArt from "../assets/fushikahaku-art.webp";
import yanomeelderArt from "../assets/yanomeelder-art.webp";
import kingrenlilArt from "../assets/kingrenlil-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  fushi: { src: fushiArt, objectPosition: "50% 50%" },
  joanne: { src: joanneArt, objectPosition: "50% 50%" },
  march: { src: marchArt, objectPosition: "50% 50%" },
  parona: { src: paronaArt, objectPosition: "50% 50%" },
  pioran: { src: pioranArt, objectPosition: "50% 50%" },
  gugu: { src: guguArt, objectPosition: "50% 50%" },
  reen: { src: reenArt, objectPosition: "50% 50%" },
  shinfumetsu: { src: shinfumetsuArt, objectPosition: "50% 50%" },
  oniguma: { src: onigumaArt, objectPosition: "50% 50%" },
  hayase: { src: hayaseArt, objectPosition: "50% 50%" },
  kahaku: { src: kahakuArt, objectPosition: "50% 50%" },
  hisame: { src: hisameArt, objectPosition: "50% 50%" },
  tonari: { src: tonariArt, objectPosition: "50% 50%" },
  sandel: { src: sandelArt, objectPosition: "50% 50%" },
  mia: { src: miaArt, objectPosition: "50% 50%" },
  uroi: { src: uroiArt, objectPosition: "50% 50%" },
  fuuna: { src: fuunaArt, objectPosition: "50% 50%" },
  takunaha: { src: takunahaArt, objectPosition: "50% 50%" },
  observer: { src: observerArt, objectPosition: "50% 50%" },
  knocker: { src: knockerArt, objectPosition: "50% 50%" },
  bonshen: { src: bonshenArt, objectPosition: "50% 50%" },
  messar: { src: messarArt, objectPosition: "50% 50%" },
  alme: { src: almeArt, objectPosition: "50% 50%" },
  cam: { src: camArt, objectPosition: "50% 50%" },
  todo: { src: todoArt, objectPosition: "50% 50%" },
  eko: { src: ekoArt, objectPosition: "50% 50%" },
  mizuha: { src: mizuhaArt, objectPosition: "50% 50%" },
  hanna: { src: hannaArt, objectPosition: "50% 50%" },
  yuki: { src: yukiArt, objectPosition: "50% 50%" },
  aoki: { src: aokiArt, objectPosition: "50% 50%" },
  mimori: { src: mimoriArt, objectPosition: "50% 50%" },
  kai: { src: kaiArt, objectPosition: "50% 50%" },
  hylo: { src: hyloArt, objectPosition: "50% 50%" },
  serafumetsu: { src: serafumetsuArt, objectPosition: "50% 50%" },
  isaku: { src: isakuArt, objectPosition: "50% 50%" },
  fushibear: { src: fushibearArt, objectPosition: "50% 50%" },
  fushimarch: { src: fushimarchArt, objectPosition: "50% 50%" },
  fushigugu: { src: fushiguguArt, objectPosition: "50% 50%" },
  fushipioran: { src: fushipioranArt, objectPosition: "50% 50%" },
  fushitonari: { src: fushitonariArt, objectPosition: "50% 50%" },
  fushimole: { src: fushimoleArt, objectPosition: "50% 50%" },
  fushifish: { src: fushifishArt, objectPosition: "50% 50%" },
  fushibird: { src: fushibirdArt, objectPosition: "50% 50%" },
  fushihorse: { src: fushihorseArt, objectPosition: "50% 50%" },
  fushicrab: { src: fushicrabArt, objectPosition: "50% 50%" },
  fushisnake: { src: fushisnakeArt, objectPosition: "50% 50%" },
  fushiboar: { src: fushiboarArt, objectPosition: "50% 50%" },
  fushideer: { src: fushideerArt, objectPosition: "50% 50%" },
  fushicat: { src: fushicatArt, objectPosition: "50% 50%" },
  fushidog: { src: fushidogArt, objectPosition: "50% 50%" },
  knockercore: { src: knockercoreArt, objectPosition: "50% 50%" },
  guardians: { src: guardiansArt, objectPosition: "50% 50%" },
  oyaji: { src: oyajiArt, objectPosition: "50% 50%" },
  orb: { src: orbArt, objectPosition: "50% 50%" },
  fushiparona: { src: fushiparonaArt, objectPosition: "50% 50%" },
  fushikahaku: { src: fushikahakuArt, objectPosition: "50% 50%" },
  yanomeelder: { src: yanomeelderArt, objectPosition: "50% 50%" },
  kingrenlil: { src: kingrenlilArt, objectPosition: "50% 50%" },
};
