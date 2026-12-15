// バッチ72: すばらしきこのせかい残り12＋ミサイド8。のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import tweyashiroArt from "../assets/tweyashiro-art.webp";
import twekitanijiArt from "../assets/twekitaniji-art.webp";
import twekonishiArt from "../assets/twekonishi-art.webp";
import tweshokaArt from "../assets/tweshoka-art.webp";
import twerindoArt from "../assets/twerindo-art.webp";
import twefretArt from "../assets/twefret-art.webp";
import twenagiArt from "../assets/twenagi-art.webp";
import tweminamimotoshoArt from "../assets/tweminamimotosho-art.webp";
import twekanonArt from "../assets/twekanon-art.webp";
import twesusukichiArt from "../assets/twesusukichi-art.webp";
import twetsugumiArt from "../assets/twetsugumi-art.webp";
import twecocoArt from "../assets/twecoco-art.webp";
import mscrazyArt from "../assets/mscrazy-art.webp";
import mschibiArt from "../assets/mschibi-art.webp";
import msshortArt from "../assets/msshort-art.webp";
import mskindArt from "../assets/mskind-art.webp";
import mscappieArt from "../assets/mscappie-art.webp";
import mstinyArt from "../assets/mstiny-art.webp";
import msdummyArt from "../assets/msdummy-art.webp";
import msghostArt from "../assets/msghost-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  tweyashiro: { src: tweyashiroArt, objectPosition: "50% 50%" },
  twekitaniji: { src: twekitanijiArt, objectPosition: "50% 50%" },
  twekonishi: { src: twekonishiArt, objectPosition: "50% 50%" },
  tweshoka: { src: tweshokaArt, objectPosition: "50% 50%" },
  twerindo: { src: twerindoArt, objectPosition: "50% 50%" },
  twefret: { src: twefretArt, objectPosition: "50% 50%" },
  twenagi: { src: twenagiArt, objectPosition: "50% 50%" },
  tweminamimotosho: { src: tweminamimotoshoArt, objectPosition: "50% 50%" },
  twekanon: { src: twekanonArt, objectPosition: "50% 50%" },
  twesusukichi: { src: twesusukichiArt, objectPosition: "50% 50%" },
  twetsugumi: { src: twetsugumiArt, objectPosition: "50% 50%" },
  twecoco: { src: twecocoArt, objectPosition: "50% 50%" },
  mscrazy: { src: mscrazyArt, objectPosition: "50% 50%" },
  mschibi: { src: mschibiArt, objectPosition: "50% 50%" },
  msshort: { src: msshortArt, objectPosition: "50% 50%" },
  mskind: { src: mskindArt, objectPosition: "50% 50%" },
  mscappie: { src: mscappieArt, objectPosition: "50% 50%" },
  mstiny: { src: mstinyArt, objectPosition: "50% 50%" },
  msdummy: { src: msdummyArt, objectPosition: "50% 50%" },
  msghost: { src: msghostArt, objectPosition: "50% 50%" },
};
