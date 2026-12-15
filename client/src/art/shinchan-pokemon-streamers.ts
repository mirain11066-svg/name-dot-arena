// クレヨンしんちゃん残り + ポケモン + 有名配信者 batchのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import ythikaruArt from "../assets/ythikaru-art.webp";
import scactionArt from "../assets/scaction-art.webp";
import scburiburiArt from "../assets/scburiburi-art.webp";
import scaiArt from "../assets/scai-art.webp";
import sckuroisoArt from "../assets/sckuroiso-art.webp";
import scyoshinagaArt from "../assets/scyoshinaga-art.webp";
import scmatsuzakaArt from "../assets/scmatsuzaka-art.webp";
import scenchoArt from "../assets/scencho-art.webp";
import scageoArt from "../assets/scageo-art.webp";
import scginnosukeArt from "../assets/scginnosuke-art.webp";
import sctsuruArt from "../assets/sctsuru-art.webp";
import scryukoArt from "../assets/scryuko-art.webp";
import poipoleArt from "../assets/poipole-art.webp";
import naganadelArt from "../assets/naganadel-art.webp";
import ythikakinArt from "../assets/ythikakin-art.webp";
import ythajimeArt from "../assets/ythajime-art.webp";
import yttokaiArt from "../assets/yttokai-art.webp";
import ytfischersArt from "../assets/ytfischers-art.webp";
import ytrikuArt from "../assets/ytriku-art.webp";
import ytraphaelArt from "../assets/ytraphael-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  ythikaru: { src: ythikaruArt, objectPosition: "50% 50%" },
  scaction: { src: scactionArt, objectPosition: "50% 50%" },
  scburiburi: { src: scburiburiArt, objectPosition: "50% 50%" },
  scai: { src: scaiArt, objectPosition: "50% 50%" },
  sckuroiso: { src: sckuroisoArt, objectPosition: "50% 50%" },
  scyoshinaga: { src: scyoshinagaArt, objectPosition: "50% 50%" },
  scmatsuzaka: { src: scmatsuzakaArt, objectPosition: "50% 50%" },
  scencho: { src: scenchoArt, objectPosition: "50% 50%" },
  scageo: { src: scageoArt, objectPosition: "50% 50%" },
  scginnosuke: { src: scginnosukeArt, objectPosition: "50% 50%" },
  sctsuru: { src: sctsuruArt, objectPosition: "50% 50%" },
  scryuko: { src: scryukoArt, objectPosition: "50% 50%" },
  poipole: { src: poipoleArt, objectPosition: "50% 50%" },
  naganadel: { src: naganadelArt, objectPosition: "50% 50%" },
  ythikakin: { src: ythikakinArt, objectPosition: "50% 50%" },
  ythajime: { src: ythajimeArt, objectPosition: "50% 50%" },
  yttokai: { src: yttokaiArt, objectPosition: "50% 50%" },
  ytfischers: { src: ytfischersArt, objectPosition: "50% 50%" },
  ytriku: { src: ytrikuArt, objectPosition: "50% 50%" },
  ytraphael: { src: ytraphaelArt, objectPosition: "50% 50%" },
};
