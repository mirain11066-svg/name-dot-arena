// バッチ57: SINoALICE残り6枚＋SEKIRO14枚のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import saaladdinArt from "../assets/saaladdin-art.webp";
import sascheherazadeArt from "../assets/sascheherazade-art.webp";
import saraouArt from "../assets/saraou-art.webp";
import sayokubouArt from "../assets/sayokubou-art.webp";
import sagishinArt from "../assets/sagishin-art.webp";
import saankiArt from "../assets/saanki-art.webp";
import skwolfArt from "../assets/skwolf-art.webp";
import skkuroArt from "../assets/skkuro-art.webp";
import skgenichiroArt from "../assets/skgenichiro-art.webp";
import skisshinArt from "../assets/skisshin-art.webp";
import skemmaArt from "../assets/skemma-art.webp";
import skbusshiArt from "../assets/skbusshi-art.webp";
import skfukuroArt from "../assets/skfukuro-art.webp";
import skochouArt from "../assets/skochou-art.webp";
import skhakaishouArt from "../assets/skhakaishou-art.webp";
import sksanzaruArt from "../assets/sksanzaru-art.webp";
import skmiyaArt from "../assets/skmiya-art.webp";
import sksakuraArt from "../assets/sksakura-art.webp";
import skgyoubuArt from "../assets/skgyoubu-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  saaladdin: { src: saaladdinArt, objectPosition: "50% 50%" },
  sascheherazade: { src: sascheherazadeArt, objectPosition: "50% 50%" },
  saraou: { src: saraouArt, objectPosition: "50% 50%" },
  sayokubou: { src: sayokubouArt, objectPosition: "50% 50%" },
  sagishin: { src: sagishinArt, objectPosition: "50% 50%" },
  saanki: { src: saankiArt, objectPosition: "50% 50%" },
  skwolf: { src: skwolfArt, objectPosition: "50% 50%" },
  skkuro: { src: skkuroArt, objectPosition: "50% 50%" },
  skgenichiro: { src: skgenichiroArt, objectPosition: "50% 50%" },
  skisshin: { src: skisshinArt, objectPosition: "50% 50%" },
  skemma: { src: skemmaArt, objectPosition: "50% 50%" },
  skbusshi: { src: skbusshiArt, objectPosition: "50% 50%" },
  skfukuro: { src: skfukuroArt, objectPosition: "50% 50%" },
  skochou: { src: skochouArt, objectPosition: "50% 50%" },
  skhakaishou: { src: skhakaishouArt, objectPosition: "50% 50%" },
  sksanzaru: { src: sksanzaruArt, objectPosition: "50% 50%" },
  skmiya: { src: skmiyaArt, objectPosition: "50% 50%" },
  sksakura: { src: sksakuraArt, objectPosition: "50% 50%" },
  skgyoubu: { src: skgyoubuArt, objectPosition: "50% 50%" },
};
