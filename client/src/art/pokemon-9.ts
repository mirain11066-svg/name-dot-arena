// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import vibravaArt from "../assets/vibrava-art.webp";
import flygonArt from "../assets/flygon-art.webp";
import cacneaArt from "../assets/cacnea-art.webp";
import cacturneArt from "../assets/cacturne-art.webp";
import swabluArt from "../assets/swablu-art.webp";
import altariaArt from "../assets/altaria-art.webp";
import zangooseArt from "../assets/zangoose-art.webp";
import seviperArt from "../assets/seviper-art.webp";
import lunatoneArt from "../assets/lunatone-art.webp";
import solrockArt from "../assets/solrock-art.webp";
import barboachArt from "../assets/barboach-art.webp";
import whiscashArt from "../assets/whiscash-art.webp";
import corphishArt from "../assets/corphish-art.webp";
import crawdauntArt from "../assets/crawdaunt-art.webp";
import baltoyArt from "../assets/baltoy-art.webp";
import claydolArt from "../assets/claydol-art.webp";
import lileepArt from "../assets/lileep-art.webp";
import cradilyArt from "../assets/cradily-art.webp";
import anorithArt from "../assets/anorith-art.webp";
import armaldoArt from "../assets/armaldo-art.webp";
import feebasArt from "../assets/feebas-art.webp";
import miloticArt from "../assets/milotic-art.webp";
import castformArt from "../assets/castform-art.webp";
import kecleonArt from "../assets/kecleon-art.webp";
import shuppetArt from "../assets/shuppet-art.webp";
import banetteArt from "../assets/banette-art.webp";
import duskullArt from "../assets/duskull-art.webp";
import dusclopsArt from "../assets/dusclops-art.webp";
import dusknoirArt from "../assets/dusknoir-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  vibrava: { src: vibravaArt, objectPosition: "50% 50%" },
  flygon: { src: flygonArt, objectPosition: "50% 50%" },
  cacnea: { src: cacneaArt, objectPosition: "50% 50%" },
  cacturne: { src: cacturneArt, objectPosition: "50% 50%" },
  swablu: { src: swabluArt, objectPosition: "50% 50%" },
  altaria: { src: altariaArt, objectPosition: "50% 50%" },
  zangoose: { src: zangooseArt, objectPosition: "50% 50%" },
  seviper: { src: seviperArt, objectPosition: "50% 50%" },
  lunatone: { src: lunatoneArt, objectPosition: "50% 50%" },
  solrock: { src: solrockArt, objectPosition: "50% 50%" },
  barboach: { src: barboachArt, objectPosition: "50% 50%" },
  whiscash: { src: whiscashArt, objectPosition: "50% 50%" },
  corphish: { src: corphishArt, objectPosition: "50% 50%" },
  crawdaunt: { src: crawdauntArt, objectPosition: "50% 50%" },
  baltoy: { src: baltoyArt, objectPosition: "50% 50%" },
  claydol: { src: claydolArt, objectPosition: "50% 50%" },
  lileep: { src: lileepArt, objectPosition: "50% 50%" },
  cradily: { src: cradilyArt, objectPosition: "50% 50%" },
  anorith: { src: anorithArt, objectPosition: "50% 50%" },
  armaldo: { src: armaldoArt, objectPosition: "50% 50%" },
  feebas: { src: feebasArt, objectPosition: "50% 50%" },
  milotic: { src: miloticArt, objectPosition: "50% 50%" },
  castform: { src: castformArt, objectPosition: "50% 50%" },
  kecleon: { src: kecleonArt, objectPosition: "50% 50%" },
  shuppet: { src: shuppetArt, objectPosition: "50% 50%" },
  banette: { src: banetteArt, objectPosition: "50% 50%" },
  duskull: { src: duskullArt, objectPosition: "50% 50%" },
  dusclops: { src: dusclopsArt, objectPosition: "50% 50%" },
  dusknoir: { src: dusknoirArt, objectPosition: "50% 50%" },
};
