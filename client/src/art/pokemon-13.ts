// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import bonslyArt from "../assets/bonsly-art.webp";
import mimejrArt from "../assets/mimejr-art.webp";
import happinyArt from "../assets/happiny-art.webp";
import chatotArt from "../assets/chatot-art.webp";
import spiritombArt from "../assets/spiritomb-art.webp";
import gibleArt from "../assets/gible-art.webp";
import gabiteArt from "../assets/gabite-art.webp";
import garchompArt from "../assets/garchomp-art.webp";
import munchlaxArt from "../assets/munchlax-art.webp";
import rioluArt from "../assets/riolu-art.webp";
import lucarioArt from "../assets/lucario-art.webp";
import hippopotasArt from "../assets/hippopotas-art.webp";
import hippowdonArt from "../assets/hippowdon-art.webp";
import skorupiArt from "../assets/skorupi-art.webp";
import drapionArt from "../assets/drapion-art.webp";
import croagunkArt from "../assets/croagunk-art.webp";
import toxicroakArt from "../assets/toxicroak-art.webp";
import finneonArt from "../assets/finneon-art.webp";
import lumineonArt from "../assets/lumineon-art.webp";
import snoverArt from "../assets/snover-art.webp";
import abomasnowArt from "../assets/abomasnow-art.webp";
import magnezoneArt from "../assets/magnezone-art.webp";
import lickilickyArt from "../assets/lickilicky-art.webp";
import rhyperiorArt from "../assets/rhyperior-art.webp";
import tangrowthArt from "../assets/tangrowth-art.webp";
import electivireArt from "../assets/electivire-art.webp";
import magmortarArt from "../assets/magmortar-art.webp";
import leafeonArt from "../assets/leafeon-art.webp";
import glaceonArt from "../assets/glaceon-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  bonsly: { src: bonslyArt, objectPosition: "50% 50%" },
  mimejr: { src: mimejrArt, objectPosition: "50% 50%" },
  happiny: { src: happinyArt, objectPosition: "50% 50%" },
  chatot: { src: chatotArt, objectPosition: "50% 50%" },
  spiritomb: { src: spiritombArt, objectPosition: "50% 50%" },
  gible: { src: gibleArt, objectPosition: "50% 50%" },
  gabite: { src: gabiteArt, objectPosition: "50% 50%" },
  garchomp: { src: garchompArt, objectPosition: "50% 50%" },
  munchlax: { src: munchlaxArt, objectPosition: "50% 50%" },
  riolu: { src: rioluArt, objectPosition: "50% 50%" },
  lucario: { src: lucarioArt, objectPosition: "50% 50%" },
  hippopotas: { src: hippopotasArt, objectPosition: "50% 50%" },
  hippowdon: { src: hippowdonArt, objectPosition: "50% 50%" },
  skorupi: { src: skorupiArt, objectPosition: "50% 50%" },
  drapion: { src: drapionArt, objectPosition: "50% 50%" },
  croagunk: { src: croagunkArt, objectPosition: "50% 50%" },
  toxicroak: { src: toxicroakArt, objectPosition: "50% 50%" },
  finneon: { src: finneonArt, objectPosition: "50% 50%" },
  lumineon: { src: lumineonArt, objectPosition: "50% 50%" },
  snover: { src: snoverArt, objectPosition: "50% 50%" },
  abomasnow: { src: abomasnowArt, objectPosition: "50% 50%" },
  magnezone: { src: magnezoneArt, objectPosition: "50% 50%" },
  lickilicky: { src: lickilickyArt, objectPosition: "50% 50%" },
  rhyperior: { src: rhyperiorArt, objectPosition: "50% 50%" },
  tangrowth: { src: tangrowthArt, objectPosition: "50% 50%" },
  electivire: { src: electivireArt, objectPosition: "50% 50%" },
  magmortar: { src: magmortarArt, objectPosition: "50% 50%" },
  leafeon: { src: leafeonArt, objectPosition: "50% 50%" },
  glaceon: { src: glaceonArt, objectPosition: "50% 50%" },
};
