// 自動作品タスク バッチ19 (2026-12-11): ニーアのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import nrblackgirlArt from "../assets/nrblackgirl-art.webp";
import nrdollArt from "../assets/nrdoll-art.webp";
import nrdimosArt from "../assets/nrdimos-art.webp";
import nrakehaArt from "../assets/nrakeha-art.webp";
import nrargoArt from "../assets/nrargo-art.webp";
import nrlarsArt from "../assets/nrlars-art.webp";
import nrgriffArt from "../assets/nrgriff-art.webp";
import nrnoelleArt from "../assets/nrnoelle-art.webp";
import nrfioArt from "../assets/nrfio-art.webp";
import nrlevaniaArt from "../assets/nrlevania-art.webp";
import nrsaryuArt from "../assets/nrsaryu-art.webp";
import nryudilArt from "../assets/nryudil-art.webp";
import nrrionArt from "../assets/nrrion-art.webp";
import nr063yArt from "../assets/nr063y-art.webp";
import nr10hArt from "../assets/nr10h-art.webp";
import nrmarieArt from "../assets/nrmarie-art.webp";
import bkbakiArt from "../assets/bkbaki-art.webp";
import bkyujiroArt from "../assets/bkyujiro-art.webp";
import bkjackArt from "../assets/bkjack-art.webp";
import bkyuichiroArt from "../assets/bkyuichiro-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  nrblackgirl: { src: nrblackgirlArt, objectPosition: "50% 50%" },
  nrdoll: { src: nrdollArt, objectPosition: "50% 50%" },
  nrdimos: { src: nrdimosArt, objectPosition: "50% 50%" },
  nrakeha: { src: nrakehaArt, objectPosition: "50% 50%" },
  nrargo: { src: nrargoArt, objectPosition: "50% 50%" },
  nrlars: { src: nrlarsArt, objectPosition: "50% 50%" },
  nrgriff: { src: nrgriffArt, objectPosition: "50% 50%" },
  nrnoelle: { src: nrnoelleArt, objectPosition: "50% 50%" },
  nrfio: { src: nrfioArt, objectPosition: "50% 50%" },
  nrlevania: { src: nrlevaniaArt, objectPosition: "50% 50%" },
  nrsaryu: { src: nrsaryuArt, objectPosition: "50% 50%" },
  nryudil: { src: nryudilArt, objectPosition: "50% 50%" },
  nrrion: { src: nrrionArt, objectPosition: "65% 50%" },
  nr063y: { src: nr063yArt, objectPosition: "50% 50%" },
  nr10h: { src: nr10hArt, objectPosition: "50% 50%" },
  nrmarie: { src: nrmarieArt, objectPosition: "50% 50%" },
  bkbaki: { src: bkbakiArt, objectPosition: "50% 50%" },
  bkyujiro: { src: bkyujiroArt, objectPosition: "50% 50%" },
  bkjack: { src: bkjackArt, objectPosition: "50% 50%" },
  bkyuichiro: { src: bkyuichiroArt, objectPosition: "50% 50%" },
};
