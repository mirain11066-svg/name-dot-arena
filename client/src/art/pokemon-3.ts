// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import yanmaArt from "../assets/yanma-art.webp";
import yanmegaArt from "../assets/yanmega-art.webp";
import wooperArt from "../assets/wooper-art.webp";
import pwooperArt from "../assets/pwooper-art.webp";
import quagsireArt from "../assets/quagsire-art.webp";
import espeonArt from "../assets/espeon-art.webp";
import umbreonArt from "../assets/umbreon-art.webp";
import murkrowArt from "../assets/murkrow-art.webp";
import honchkrowArt from "../assets/honchkrow-art.webp";
import slowkingArt from "../assets/slowking-art.webp";
import gslowkingArt from "../assets/gslowking-art.webp";
import misdreavusArt from "../assets/misdreavus-art.webp";
import mismagiusArt from "../assets/mismagius-art.webp";
import unownArt from "../assets/unown-art.webp";
import wobbuffetArt from "../assets/wobbuffet-art.webp";
import girafarigArt from "../assets/girafarig-art.webp";
import farigirafArt from "../assets/farigiraf-art.webp";
import pinecoArt from "../assets/pineco-art.webp";
import forretressArt from "../assets/forretress-art.webp";
import dunsparceArt from "../assets/dunsparce-art.webp";
import dudunsparceArt from "../assets/dudunsparce-art.webp";
import gligarArt from "../assets/gligar-art.webp";
import gliscorArt from "../assets/gliscor-art.webp";
import snubbullArt from "../assets/snubbull-art.webp";
import granbullArt from "../assets/granbull-art.webp";
import qwilfishArt from "../assets/qwilfish-art.webp";
import hqwilfishArt from "../assets/hqwilfish-art.webp";
import overqwilArt from "../assets/overqwil-art.webp";
import scizorArt from "../assets/scizor-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  yanma: { src: yanmaArt, objectPosition: "50% 50%" },
  yanmega: { src: yanmegaArt, objectPosition: "50% 50%" },
  wooper: { src: wooperArt, objectPosition: "50% 50%" },
  pwooper: { src: pwooperArt, objectPosition: "50% 50%" },
  quagsire: { src: quagsireArt, objectPosition: "50% 50%" },
  espeon: { src: espeonArt, objectPosition: "50% 50%" },
  umbreon: { src: umbreonArt, objectPosition: "50% 50%" },
  murkrow: { src: murkrowArt, objectPosition: "50% 50%" },
  honchkrow: { src: honchkrowArt, objectPosition: "50% 50%" },
  slowking: { src: slowkingArt, objectPosition: "50% 50%" },
  gslowking: { src: gslowkingArt, objectPosition: "50% 50%" },
  misdreavus: { src: misdreavusArt, objectPosition: "50% 50%" },
  mismagius: { src: mismagiusArt, objectPosition: "50% 50%" },
  unown: { src: unownArt, objectPosition: "50% 50%" },
  wobbuffet: { src: wobbuffetArt, objectPosition: "50% 50%" },
  girafarig: { src: girafarigArt, objectPosition: "50% 50%" },
  farigiraf: { src: farigirafArt, objectPosition: "50% 50%" },
  pineco: { src: pinecoArt, objectPosition: "50% 50%" },
  forretress: { src: forretressArt, objectPosition: "50% 50%" },
  dunsparce: { src: dunsparceArt, objectPosition: "50% 50%" },
  dudunsparce: { src: dudunsparceArt, objectPosition: "50% 50%" },
  gligar: { src: gligarArt, objectPosition: "50% 50%" },
  gliscor: { src: gliscorArt, objectPosition: "50% 50%" },
  snubbull: { src: snubbullArt, objectPosition: "50% 50%" },
  granbull: { src: granbullArt, objectPosition: "50% 50%" },
  qwilfish: { src: qwilfishArt, objectPosition: "50% 50%" },
  hqwilfish: { src: hqwilfishArt, objectPosition: "50% 50%" },
  overqwil: { src: overqwilArt, objectPosition: "50% 50%" },
  scizor: { src: scizorArt, objectPosition: "50% 50%" },
};
