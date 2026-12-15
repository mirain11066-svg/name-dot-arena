// 自動作品タスク バッチ17 (2026-12-11): ドラッグオンのカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import dodthreeArt from "../assets/dodthree-art.webp";
import dodfourArt from "../assets/dodfour-art.webp";
import na2bArt from "../assets/na2b-art.webp";
import na9sArt from "../assets/na9s-art.webp";
import naa2Art from "../assets/naa2-art.webp";
import nawhiteArt from "../assets/nawhite-art.webp";
import na6oArt from "../assets/na6o-art.webp";
import na21oArt from "../assets/na21o-art.webp";
import naadamArt from "../assets/naadam-art.webp";
import napascalArt from "../assets/napascal-art.webp";
import nadevolaArt from "../assets/nadevola-art.webp";
import napopolaArt from "../assets/napopola-art.webp";
import naemilArt from "../assets/naemil-art.webp";
import naanemoneArt from "../assets/naanemone-art.webp";
import nalilyArt from "../assets/nalily-art.webp";
import najackassArt from "../assets/najackass-art.webp";
import naredgirlArt from "../assets/naredgirl-art.webp";
import naforestkingArt from "../assets/naforestking-art.webp";
import nabeauvoirArt from "../assets/nabeauvoir-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  dodthree: { src: dodthreeArt, objectPosition: "50% 50%" },
  dodfour: { src: dodfourArt, objectPosition: "50% 50%" },
  na2b: { src: na2bArt, objectPosition: "50% 50%" },
  na9s: { src: na9sArt, objectPosition: "50% 50%" },
  naa2: { src: naa2Art, objectPosition: "50% 50%" },
  nawhite: { src: nawhiteArt, objectPosition: "50% 50%" },
  na6o: { src: na6oArt, objectPosition: "50% 50%" },
  na21o: { src: na21oArt, objectPosition: "50% 50%" },
  naadam: { src: naadamArt, objectPosition: "50% 50%" },
  napascal: { src: napascalArt, objectPosition: "50% 50%" },
  nadevola: { src: nadevolaArt, objectPosition: "50% 50%" },
  napopola: { src: napopolaArt, objectPosition: "50% 50%" },
  naemil: { src: naemilArt, objectPosition: "50% 50%" },
  naanemone: { src: naanemoneArt, objectPosition: "50% 50%" },
  nalily: { src: nalilyArt, objectPosition: "50% 50%" },
  najackass: { src: najackassArt, objectPosition: "50% 50%" },
  naredgirl: { src: naredgirlArt, objectPosition: "50% 50%" },
  naforestking: { src: naforestkingArt, objectPosition: "50% 50%" },
  nabeauvoir: { src: nabeauvoirArt, objectPosition: "50% 50%" },
};
