// 東京リベンジャーズのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import mikeyArt from "../assets/mikey-art.webp";
import drakenArt from "../assets/draken-art.webp";
import takemichiArt from "../assets/takemichi-art.webp";
import bajiArt from "../assets/baji-art.webp";
import chifuyuArt from "../assets/chifuyu-art.webp";
import mitsuyaArt from "../assets/mitsuya-art.webp";
import pahchinArt from "../assets/pahchin-art.webp";
import pehyanArt from "../assets/pehyan-art.webp";
import smileyArt from "../assets/smiley-art.webp";
import angryArt from "../assets/angry-art.webp";
import muchoArt from "../assets/mucho-art.webp";
import hanmaArt from "../assets/hanma-art.webp";
import kisakiArt from "../assets/kisaki-art.webp";
import kazutoraArt from "../assets/kazutora-art.webp";
import inupiArt from "../assets/inupi-art.webp";
import kokoArt from "../assets/koko-art.webp";
import taijutrArt from "../assets/taijutr-art.webp";
import hakkaiArt from "../assets/hakkai-art.webp";
import yuzuhaArt from "../assets/yuzuha-art.webp";
import izanaArt from "../assets/izana-art.webp";
import kakuchoArt from "../assets/kakucho-art.webp";
import ranArt from "../assets/ran-art.webp";
import rindoArt from "../assets/rindo-art.webp";
import mocchiArt from "../assets/mocchi-art.webp";
import shiontrArt from "../assets/shiontr-art.webp";
import shinichiroArt from "../assets/shinichiro-art.webp";
import emmaArt from "../assets/emma-art.webp";
import hinatrArt from "../assets/hinatr-art.webp";
import naotoArt from "../assets/naoto-art.webp";
import akkunArt from "../assets/akkun-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  mikey: { src: mikeyArt, objectPosition: "50% 50%" },
  draken: { src: drakenArt, objectPosition: "50% 50%" },
  takemichi: { src: takemichiArt, objectPosition: "50% 50%" },
  baji: { src: bajiArt, objectPosition: "50% 50%" },
  chifuyu: { src: chifuyuArt, objectPosition: "50% 50%" },
  mitsuya: { src: mitsuyaArt, objectPosition: "50% 50%" },
  pahchin: { src: pahchinArt, objectPosition: "50% 50%" },
  pehyan: { src: pehyanArt, objectPosition: "50% 50%" },
  smiley: { src: smileyArt, objectPosition: "50% 50%" },
  angry: { src: angryArt, objectPosition: "50% 50%" },
  mucho: { src: muchoArt, objectPosition: "50% 50%" },
  hanma: { src: hanmaArt, objectPosition: "50% 50%" },
  kisaki: { src: kisakiArt, objectPosition: "50% 50%" },
  kazutora: { src: kazutoraArt, objectPosition: "50% 50%" },
  inupi: { src: inupiArt, objectPosition: "50% 50%" },
  koko: { src: kokoArt, objectPosition: "50% 50%" },
  taijutr: { src: taijutrArt, objectPosition: "50% 50%" },
  hakkai: { src: hakkaiArt, objectPosition: "50% 50%" },
  yuzuha: { src: yuzuhaArt, objectPosition: "50% 50%" },
  izana: { src: izanaArt, objectPosition: "50% 50%" },
  kakucho: { src: kakuchoArt, objectPosition: "50% 50%" },
  ran: { src: ranArt, objectPosition: "50% 50%" },
  rindo: { src: rindoArt, objectPosition: "50% 50%" },
  mocchi: { src: mocchiArt, objectPosition: "50% 50%" },
  shiontr: { src: shiontrArt, objectPosition: "50% 50%" },
  shinichiro: { src: shinichiroArt, objectPosition: "50% 50%" },
  emma: { src: emmaArt, objectPosition: "50% 50%" },
  hinatr: { src: hinatrArt, objectPosition: "50% 50%" },
  naoto: { src: naotoArt, objectPosition: "50% 50%" },
  akkun: { src: akkunArt, objectPosition: "50% 50%" },
};
