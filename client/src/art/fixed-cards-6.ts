// 固定カード（ヒーローバンクほか）（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import nkaliceArt from "../assets/nkalice-art.webp";
import nkcocoaArt from "../assets/nkcocoa-art.webp";
import nkdieselArt from "../assets/nkdiesel-art.webp";
import nkeunhwaArt from "../assets/nkeunhwa-art.webp";
import nkexiaArt from "../assets/nkexia-art.webp";
import nkfrimaArt from "../assets/nkfrima-art.webp";
import nkguillotineArt from "../assets/nkguillotine-art.webp";
import nkjackalArt from "../assets/nkjackal-art.webp";
import nkludmillaArt from "../assets/nkludmilla-art.webp";
import nkmaidenArt from "../assets/nkmaiden-art.webp";
import nkmaryArt from "../assets/nkmary-art.webp";
import nkmilkArt from "../assets/nkmilk-art.webp";
import nknovelArt from "../assets/nknovel-art.webp";
import nkpepperArt from "../assets/nkpepper-art.webp";
import nkrupeeArt from "../assets/nkrupee-art.webp";
import nksodaArt from "../assets/nksoda-art.webp";
import nksugarArt from "../assets/nksugar-art.webp";
import nkviperArt from "../assets/nkviper-art.webp";
import nkyanArt from "../assets/nkyan-art.webp";
import dqmaribelArt from "../assets/dqmaribel-art.webp";
import dqdarkdreamArt from "../assets/dqdarkdream-art.webp";
import mtsamusArt from "../assets/mtsamus-art.webp";
import srkittyArt from "../assets/srkitty-art.webp";
import srmymeloArt from "../assets/srmymelo-art.webp";
import srkuromiArt from "../assets/srkuromi-art.webp";
import srcinnamonArt from "../assets/srcinnamon-art.webp";
import srpuddingArt from "../assets/srpudding-art.webp";
import srpochaccoArt from "../assets/srpochacco-art.webp";
import srkeroppiArt from "../assets/srkeroppi-art.webp";
import srbadtzArt from "../assets/srbadtz-art.webp";
import srhangyodonArt from "../assets/srhangyodon-art.webp";
import srpekkleArt from "../assets/srpekkle-art.webp";
import srtuxedoArt from "../assets/srtuxedo-art.webp";
import srkikiArt from "../assets/srkiki-art.webp";
import srlalaArt from "../assets/srlala-art.webp";
import srgudetamaArt from "../assets/srgudetama-art.webp";
import srkuririnArt from "../assets/srkuririn-art.webp";
import srtaboArt from "../assets/srtabo-art.webp";
import srmonkichiArt from "../assets/srmonkichi-art.webp";
import srmarronArt from "../assets/srmarron-art.webp";
import srmellArt from "../assets/srmell-art.webp";
import srretsukoArt from "../assets/srretsuko-art.webp";
import srdanielArt from "../assets/srdaniel-art.webp";
import srcharmmyArt from "../assets/srcharmmy-art.webp";
import srrubyArt from "../assets/srcharmmy-art.webp";
import threimuArt from "../assets/threimu-art.webp";
import mtridleyArt from "../assets/mtridley-art.webp";
import onaiArt from "../assets/onai-art.webp";
import thmarisaArt from "../assets/thmarisa-art.webp";
import kgkaguyaArt from "../assets/kgkaguya-art.webp";
import kjkafkaArt from "../assets/kjkafka-art.webp";
import femarthArt from "../assets/femarth-art.webp";
import mcsteveArt from "../assets/mcsteve-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  nkalice: { src: nkaliceArt, objectPosition: "50% 50%" },
  nkcocoa: { src: nkcocoaArt, objectPosition: "50% 50%" },
  nkdiesel: { src: nkdieselArt, objectPosition: "50% 50%" },
  nkeunhwa: { src: nkeunhwaArt, objectPosition: "50% 50%" },
  nkexia: { src: nkexiaArt, objectPosition: "50% 50%" },
  nkfrima: { src: nkfrimaArt, objectPosition: "50% 50%" },
  nkguillotine: { src: nkguillotineArt, objectPosition: "50% 50%" },
  nkjackal: { src: nkjackalArt, objectPosition: "50% 50%" },
  nkludmilla: { src: nkludmillaArt, objectPosition: "50% 50%" },
  nkmaiden: { src: nkmaidenArt, objectPosition: "50% 50%" },
  nkmary: { src: nkmaryArt, objectPosition: "50% 50%" },
  nkmilk: { src: nkmilkArt, objectPosition: "50% 50%" },
  nknovel: { src: nknovelArt, objectPosition: "50% 50%" },
  nkpepper: { src: nkpepperArt, objectPosition: "50% 50%" },
  nkrupee: { src: nkrupeeArt, objectPosition: "50% 50%" },
  nksoda: { src: nksodaArt, objectPosition: "50% 50%" },
  nksugar: { src: nksugarArt, objectPosition: "50% 50%" },
  nkviper: { src: nkviperArt, objectPosition: "50% 50%" },
  nkyan: { src: nkyanArt, objectPosition: "50% 50%" },
  dqmaribel: { src: dqmaribelArt, objectPosition: "50% 50%" },
  dqdarkdream: { src: dqdarkdreamArt, objectPosition: "50% 50%" },
  mtsamus: { src: mtsamusArt, objectPosition: "50% 50%" },
  srkitty: { src: srkittyArt, objectPosition: "50% 50%" },
  srmymelo: { src: srmymeloArt, objectPosition: "50% 50%" },
  srkuromi: { src: srkuromiArt, objectPosition: "50% 50%" },
  srcinnamon: { src: srcinnamonArt, objectPosition: "50% 50%" },
  srpudding: { src: srpuddingArt, objectPosition: "50% 50%" },
  srpochacco: { src: srpochaccoArt, objectPosition: "50% 50%" },
  srkeroppi: { src: srkeroppiArt, objectPosition: "50% 50%" },
  srbadtz: { src: srbadtzArt, objectPosition: "50% 50%" },
  srhangyodon: { src: srhangyodonArt, objectPosition: "50% 50%" },
  srpekkle: { src: srpekkleArt, objectPosition: "50% 50%" },
  srtuxedo: { src: srtuxedoArt, objectPosition: "50% 50%" },
  srkiki: { src: srkikiArt, objectPosition: "50% 50%" },
  srlala: { src: srlalaArt, objectPosition: "50% 50%" },
  srgudetama: { src: srgudetamaArt, objectPosition: "50% 50%" },
  srkuririn: { src: srkuririnArt, objectPosition: "50% 50%" },
  srtabo: { src: srtaboArt, objectPosition: "50% 50%" },
  srmonkichi: { src: srmonkichiArt, objectPosition: "50% 50%" },
  srmarron: { src: srmarronArt, objectPosition: "50% 50%" },
  srmell: { src: srmellArt, objectPosition: "50% 50%" },
  srretsuko: { src: srretsukoArt, objectPosition: "50% 50%" },
  srdaniel: { src: srdanielArt, objectPosition: "50% 50%" },
  srcharmmy: { src: srcharmmyArt, objectPosition: "50% 50%" },
  srruby: { src: srrubyArt, objectPosition: "50% 50%" },
  threimu: { src: threimuArt, objectPosition: "50% 50%" },
  mtridley: { src: mtridleyArt, objectPosition: "50% 50%" },
  onai: { src: onaiArt, objectPosition: "50% 50%" },
  thmarisa: { src: thmarisaArt, objectPosition: "50% 50%" },
  kgkaguya: { src: kgkaguyaArt, objectPosition: "50% 50%" },
  kjkafka: { src: kjkafkaArt, objectPosition: "50% 50%" },
  femarth: { src: femarthArt, objectPosition: "50% 50%" },
  mcsteve: { src: mcsteveArt, objectPosition: "50% 50%" },
};
