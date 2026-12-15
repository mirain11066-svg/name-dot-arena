// イナズマイレブンのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import kanonArt from "../assets/kanon-art.webp";
import endoArt from "../assets/endo-art.webp";
import goenjiArt from "../assets/goenji-art.webp";
import kidoArt from "../assets/kido-art.webp";
import kazemaruArt from "../assets/kazemaru-art.webp";
import someokaArt from "../assets/someoka-art.webp";
import kabeyamaArt from "../assets/kabeyama-art.webp";
import kurimatsuArt from "../assets/kurimatsu-art.webp";
import handaArt from "../assets/handa-art.webp";
import shorinjiArt from "../assets/shorinji-art.webp";
import domonArt from "../assets/domon-art.webp";
import ichinoseArt from "../assets/ichinose-art.webp";
import meganeArt from "../assets/megane-art.webp";
import fubukiieArt from "../assets/fubukiie-art.webp";
import atsuyaArt from "../assets/atsuya-art.webp";
import hirotoArt from "../assets/hiroto-art.webp";
import midorikawaArt from "../assets/midorikawa-art.webp";
import burnArt from "../assets/burn-art.webp";
import gazelleArt from "../assets/gazelle-art.webp";
import toramaruArt from "../assets/toramaru-art.webp";
import tobitakaArt from "../assets/tobitaka-art.webp";
import sakumaArt from "../assets/sakuma-art.webp";
import gendaArt from "../assets/genda-art.webp";
import fudoArt from "../assets/fudo-art.webp";
import aphrodiArt from "../assets/aphrodi-art.webp";
import tsunamiieArt from "../assets/tsunamiie-art.webp";
import tachimukaiArt from "../assets/tachimukai-art.webp";
import desarmArt from "../assets/desarm-art.webp";
import kageyamaArt from "../assets/kageyama-art.webp";
import daisukeArt from "../assets/daisuke-art.webp";
import tenmaArt from "../assets/tenma-art.webp";
import shindoArt from "../assets/shindo-art.webp";
import tsurugiArt from "../assets/tsurugi-art.webp";
import nishizonoArt from "../assets/nishizono-art.webp";
import kuramaArt from "../assets/kurama-art.webp";
import hamanoArt from "../assets/hamano-art.webp";
import kariyaArt from "../assets/kariya-art.webp";
import sangokuArt from "../assets/sangoku-art.webp";
import kirinoArt from "../assets/kirino-art.webp";
import feiArt from "../assets/fei-art.webp";
import hakuryuArt from "../assets/hakuryu-art.webp";
import amemiyaArt from "../assets/amemiya-art.webp";
import ibukiArt from "../assets/ibuki-art.webp";
import nanobanaArt from "../assets/nanobana-art.webp";
import matatagiArt from "../assets/matatagi-art.webp";
import manabeArt from "../assets/manabe-art.webp";
import tetsukadoArt from "../assets/tetsukado-art.webp";
import minahoArt from "../assets/minaho-art.webp";
import yukimuraArt from "../assets/yukimura-art.webp";
import kusakaArt from "../assets/kusaka-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  kanon: { src: kanonArt, objectPosition: "50% 50%" },
  endo: { src: endoArt, objectPosition: "50% 50%" },
  goenji: { src: goenjiArt, objectPosition: "50% 50%" },
  kido: { src: kidoArt, objectPosition: "50% 50%" },
  kazemaru: { src: kazemaruArt, objectPosition: "50% 50%" },
  someoka: { src: someokaArt, objectPosition: "50% 50%" },
  kabeyama: { src: kabeyamaArt, objectPosition: "50% 50%" },
  kurimatsu: { src: kurimatsuArt, objectPosition: "50% 50%" },
  handa: { src: handaArt, objectPosition: "50% 50%" },
  shorinji: { src: shorinjiArt, objectPosition: "50% 50%" },
  domon: { src: domonArt, objectPosition: "50% 50%" },
  ichinose: { src: ichinoseArt, objectPosition: "50% 50%" },
  megane: { src: meganeArt, objectPosition: "50% 50%" },
  fubukiie: { src: fubukiieArt, objectPosition: "50% 50%" },
  atsuya: { src: atsuyaArt, objectPosition: "50% 50%" },
  hiroto: { src: hirotoArt, objectPosition: "50% 50%" },
  midorikawa: { src: midorikawaArt, objectPosition: "50% 50%" },
  burn: { src: burnArt, objectPosition: "50% 50%" },
  gazelle: { src: gazelleArt, objectPosition: "50% 50%" },
  toramaru: { src: toramaruArt, objectPosition: "50% 50%" },
  tobitaka: { src: tobitakaArt, objectPosition: "50% 50%" },
  sakuma: { src: sakumaArt, objectPosition: "50% 50%" },
  genda: { src: gendaArt, objectPosition: "50% 50%" },
  fudo: { src: fudoArt, objectPosition: "50% 50%" },
  aphrodi: { src: aphrodiArt, objectPosition: "50% 50%" },
  tsunamiie: { src: tsunamiieArt, objectPosition: "50% 50%" },
  tachimukai: { src: tachimukaiArt, objectPosition: "50% 50%" },
  desarm: { src: desarmArt, objectPosition: "50% 50%" },
  kageyama: { src: kageyamaArt, objectPosition: "50% 50%" },
  daisuke: { src: daisukeArt, objectPosition: "50% 50%" },
  tenma: { src: tenmaArt, objectPosition: "50% 50%" },
  shindo: { src: shindoArt, objectPosition: "50% 50%" },
  tsurugi: { src: tsurugiArt, objectPosition: "50% 50%" },
  nishizono: { src: nishizonoArt, objectPosition: "50% 50%" },
  kurama: { src: kuramaArt, objectPosition: "50% 50%" },
  hamano: { src: hamanoArt, objectPosition: "50% 50%" },
  kariya: { src: kariyaArt, objectPosition: "50% 50%" },
  sangoku: { src: sangokuArt, objectPosition: "50% 50%" },
  kirino: { src: kirinoArt, objectPosition: "50% 50%" },
  fei: { src: feiArt, objectPosition: "50% 50%" },
  hakuryu: { src: hakuryuArt, objectPosition: "50% 50%" },
  amemiya: { src: amemiyaArt, objectPosition: "50% 50%" },
  ibuki: { src: ibukiArt, objectPosition: "50% 50%" },
  nanobana: { src: nanobanaArt, objectPosition: "50% 50%" },
  matatagi: { src: matatagiArt, objectPosition: "50% 50%" },
  manabe: { src: manabeArt, objectPosition: "50% 50%" },
  tetsukado: { src: tetsukadoArt, objectPosition: "50% 50%" },
  minaho: { src: minahoArt, objectPosition: "50% 50%" },
  yukimura: { src: yukimuraArt, objectPosition: "50% 50%" },
  kusaka: { src: kusakaArt, objectPosition: "50% 50%" },
};
