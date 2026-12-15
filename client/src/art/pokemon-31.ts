// ポケモン・固定カードのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import rowletArt from "../assets/rowlet-art.webp";
import dartrixArt from "../assets/dartrix-art.webp";
import decidueyeArt from "../assets/decidueye-art.webp";
import hdecidueyeArt from "../assets/hdecidueye-art.webp";
import littenArt from "../assets/litten-art.webp";
import torracatArt from "../assets/torracat-art.webp";
import incineroarArt from "../assets/incineroar-art.webp";
import popplioArt from "../assets/popplio-art.webp";
import brionneArt from "../assets/brionne-art.webp";
import primarinaArt from "../assets/primarina-art.webp";
import pikipekArt from "../assets/pikipek-art.webp";
import trumbeakArt from "../assets/trumbeak-art.webp";
import toucannonArt from "../assets/toucannon-art.webp";
import yungoosArt from "../assets/yungoos-art.webp";
import gumshoosArt from "../assets/gumshoos-art.webp";
import grubbinArt from "../assets/grubbin-art.webp";
import charjabugArt from "../assets/charjabug-art.webp";
import vikavoltArt from "../assets/vikavolt-art.webp";
import crabrawlerArt from "../assets/crabrawler-art.webp";
import crabominableArt from "../assets/crabominable-art.webp";
import oricorioArt from "../assets/oricorio-art.webp";
import cutieflyArt from "../assets/cutiefly-art.webp";
import ribombeeArt from "../assets/ribombee-art.webp";
import rockruffArt from "../assets/rockruff-art.webp";
import lycanrocmiddayArt from "../assets/lycanrocmidday-art.webp";
import lycanrocmidnightArt from "../assets/lycanrocmidnight-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  rowlet: { src: rowletArt, objectPosition: "50% 50%" },
  dartrix: { src: dartrixArt, objectPosition: "50% 50%" },
  decidueye: { src: decidueyeArt, objectPosition: "50% 50%" },
  hdecidueye: { src: hdecidueyeArt, objectPosition: "50% 50%" },
  litten: { src: littenArt, objectPosition: "50% 50%" },
  torracat: { src: torracatArt, objectPosition: "50% 50%" },
  incineroar: { src: incineroarArt, objectPosition: "50% 50%" },
  popplio: { src: popplioArt, objectPosition: "50% 50%" },
  brionne: { src: brionneArt, objectPosition: "50% 50%" },
  primarina: { src: primarinaArt, objectPosition: "50% 50%" },
  pikipek: { src: pikipekArt, objectPosition: "50% 50%" },
  trumbeak: { src: trumbeakArt, objectPosition: "50% 50%" },
  toucannon: { src: toucannonArt, objectPosition: "50% 50%" },
  yungoos: { src: yungoosArt, objectPosition: "50% 50%" },
  gumshoos: { src: gumshoosArt, objectPosition: "50% 50%" },
  grubbin: { src: grubbinArt, objectPosition: "50% 50%" },
  charjabug: { src: charjabugArt, objectPosition: "50% 50%" },
  vikavolt: { src: vikavoltArt, objectPosition: "50% 50%" },
  crabrawler: { src: crabrawlerArt, objectPosition: "50% 50%" },
  crabominable: { src: crabominableArt, objectPosition: "50% 50%" },
  oricorio: { src: oricorioArt, objectPosition: "50% 50%" },
  cutiefly: { src: cutieflyArt, objectPosition: "50% 50%" },
  ribombee: { src: ribombeeArt, objectPosition: "50% 50%" },
  rockruff: { src: rockruffArt, objectPosition: "50% 50%" },
  lycanrocmidday: { src: lycanrocmiddayArt, objectPosition: "50% 50%" },
  lycanrocmidnight: { src: lycanrocmidnightArt, objectPosition: "50% 50%" },
};
