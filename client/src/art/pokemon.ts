// ポケモン・固定カードのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import pikachuArt from "../assets/pikachu-art.webp";
import pikachuGigantamaxArt from "../assets/pikachu-gigantamax-art.webp";
import satoshiArt from "../assets/satoshi-art-v2.webp";
import bulbasaurArt from "../assets/bulbasaur-art.webp";
import ivysaurArt from "../assets/ivysaur-art.webp";
import venusaurArt from "../assets/venusaur-art.webp";
import venusaurGigantamaxArt from "../assets/venusaur-gigantamax-art.webp";
import charmanderArt from "../assets/charmander-art.webp";
import charmeleonArt from "../assets/charmeleon-art.webp";
import charizardArt from "../assets/charizard-art.webp";
import charizardGigantamaxArt from "../assets/charizard-gigantamax-art.webp";
import squirtleArt from "../assets/squirtle-art.webp";
import wartortleArt from "../assets/wartortle-art.webp";
import blastoiseArt from "../assets/blastoise-art.webp";
import blastoiseGigantamaxArt from "../assets/blastoise-gigantamax-art.webp";
import chikoritaArt from "../assets/chikorita-art.webp";
import bayleefArt from "../assets/bayleef-art.webp";
import meganiumArt from "../assets/meganium-art.webp";
import cyndaquilArt from "../assets/cyndaquil-art.webp";
import quilavaArt from "../assets/quilava-art.webp";
import typhlosionArt from "../assets/typhlosion-art.webp";
import totodileArt from "../assets/totodile-art.webp";
import croconawArt from "../assets/croconaw-art.webp";
import feraligatrArt from "../assets/feraligatr-art.webp";
import sentretArt from "../assets/sentret-art.webp";
import furretArt from "../assets/furret-art.webp";
import hoothootArt from "../assets/hoothoot-art.webp";
import noctowlArt from "../assets/noctowl-art.webp";
import ledybaArt from "../assets/ledyba-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  pikachu: { src: pikachuArt, objectPosition: "50% 50%" },
  "pikachu-gigantamax": { src: pikachuGigantamaxArt, objectPosition: "50% 50%" },
  satoshi: { src: satoshiArt, objectPosition: "50% 50%" },
  bulbasaur: { src: bulbasaurArt, objectPosition: "50% 50%" },
  ivysaur: { src: ivysaurArt, objectPosition: "50% 50%" },
  venusaur: { src: venusaurArt, objectPosition: "50% 50%" },
  "venusaur-gigantamax": { src: venusaurGigantamaxArt, objectPosition: "50% 50%" },
  charmander: { src: charmanderArt, objectPosition: "50% 50%" },
  charmeleon: { src: charmeleonArt, objectPosition: "50% 50%" },
  charizard: { src: charizardArt, objectPosition: "50% 50%" },
  "charizard-gigantamax": { src: charizardGigantamaxArt, objectPosition: "50% 50%" },
  squirtle: { src: squirtleArt, objectPosition: "50% 50%" },
  wartortle: { src: wartortleArt, objectPosition: "50% 50%" },
  blastoise: { src: blastoiseArt, objectPosition: "50% 50%" },
  "blastoise-gigantamax": { src: blastoiseGigantamaxArt, objectPosition: "50% 50%" },
  chikorita: { src: chikoritaArt, objectPosition: "50% 50%" },
  bayleef: { src: bayleefArt, objectPosition: "50% 50%" },
  meganium: { src: meganiumArt, objectPosition: "50% 50%" },
  cyndaquil: { src: cyndaquilArt, objectPosition: "50% 50%" },
  quilava: { src: quilavaArt, objectPosition: "50% 50%" },
  typhlosion: { src: typhlosionArt, objectPosition: "50% 50%" },
  totodile: { src: totodileArt, objectPosition: "50% 50%" },
  croconaw: { src: croconawArt, objectPosition: "50% 50%" },
  feraligatr: { src: feraligatrArt, objectPosition: "50% 50%" },
  sentret: { src: sentretArt, objectPosition: "50% 50%" },
  furret: { src: furretArt, objectPosition: "50% 50%" },
  hoothoot: { src: hoothootArt, objectPosition: "50% 50%" },
  noctowl: { src: noctowlArt, objectPosition: "50% 50%" },
  ledyba: { src: ledybaArt, objectPosition: "50% 50%" },
};
