// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import lycanrocduskArt from "../assets/lycanrocdusk-art.webp";
import wishiwashiArt from "../assets/wishiwashi-art.webp";
import mareanieArt from "../assets/mareanie-art.webp";
import toxapexArt from "../assets/toxapex-art.webp";
import mudbrayArt from "../assets/mudbray-art.webp";
import mudsdaleArt from "../assets/mudsdale-art.webp";
import dewpiderArt from "../assets/dewpider-art.webp";
import araquanidArt from "../assets/araquanid-art.webp";
import fomantisArt from "../assets/fomantis-art.webp";
import lurantisArt from "../assets/lurantis-art.webp";
import morelullArt from "../assets/morelull-art.webp";
import shiinoticArt from "../assets/shiinotic-art.webp";
import salanditArt from "../assets/salandit-art.webp";
import salazzleArt from "../assets/salazzle-art.webp";
import stuffulArt from "../assets/stufful-art.webp";
import bewearArt from "../assets/bewear-art.webp";
import bounsweetArt from "../assets/bounsweet-art.webp";
import steeneeArt from "../assets/steenee-art.webp";
import tsareenaArt from "../assets/tsareena-art.webp";
import comfeyArt from "../assets/comfey-art.webp";
import oranguruArt from "../assets/oranguru-art.webp";
import passimianArt from "../assets/passimian-art.webp";
import wimpodArt from "../assets/wimpod-art.webp";
import golisopodArt from "../assets/golisopod-art.webp";
import sandygastArt from "../assets/sandygast-art.webp";
import palossandArt from "../assets/palossand-art.webp";
import pyukumukuArt from "../assets/pyukumuku-art.webp";
import typenullArt from "../assets/typenull-art.webp";
import silvallyArt from "../assets/silvally-art.webp";
import miniorArt from "../assets/minior-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  lycanrocdusk: { src: lycanrocduskArt, objectPosition: "50% 50%" },
  wishiwashi: { src: wishiwashiArt, objectPosition: "50% 50%" },
  mareanie: { src: mareanieArt, objectPosition: "50% 50%" },
  toxapex: { src: toxapexArt, objectPosition: "50% 50%" },
  mudbray: { src: mudbrayArt, objectPosition: "50% 50%" },
  mudsdale: { src: mudsdaleArt, objectPosition: "50% 50%" },
  dewpider: { src: dewpiderArt, objectPosition: "50% 50%" },
  araquanid: { src: araquanidArt, objectPosition: "50% 50%" },
  fomantis: { src: fomantisArt, objectPosition: "50% 50%" },
  lurantis: { src: lurantisArt, objectPosition: "50% 50%" },
  morelull: { src: morelullArt, objectPosition: "50% 50%" },
  shiinotic: { src: shiinoticArt, objectPosition: "50% 50%" },
  salandit: { src: salanditArt, objectPosition: "50% 50%" },
  salazzle: { src: salazzleArt, objectPosition: "50% 50%" },
  stufful: { src: stuffulArt, objectPosition: "50% 50%" },
  bewear: { src: bewearArt, objectPosition: "50% 50%" },
  bounsweet: { src: bounsweetArt, objectPosition: "50% 50%" },
  steenee: { src: steeneeArt, objectPosition: "50% 50%" },
  tsareena: { src: tsareenaArt, objectPosition: "50% 50%" },
  comfey: { src: comfeyArt, objectPosition: "50% 50%" },
  oranguru: { src: oranguruArt, objectPosition: "50% 50%" },
  passimian: { src: passimianArt, objectPosition: "50% 50%" },
  wimpod: { src: wimpodArt, objectPosition: "50% 50%" },
  golisopod: { src: golisopodArt, objectPosition: "50% 50%" },
  sandygast: { src: sandygastArt, objectPosition: "50% 50%" },
  palossand: { src: palossandArt, objectPosition: "50% 50%" },
  pyukumuku: { src: pyukumukuArt, objectPosition: "50% 50%" },
  typenull: { src: typenullArt, objectPosition: "50% 50%" },
  silvally: { src: silvallyArt, objectPosition: "50% 50%" },
  minior: { src: miniorArt, objectPosition: "50% 50%" },
};
