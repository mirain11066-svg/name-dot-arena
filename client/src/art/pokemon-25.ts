// ポケモン・固定カード（続き）のカード絵。
// 絵データは作品ごとにこのファイルへ分けてある。対戦・
// コレクションでは art/index.ts が全作品を読み込む。
import psyduckArt from "../assets/psyduck-art.webp";
import golduckArt from "../assets/golduck-art.webp";
import mankeyArt from "../assets/mankey-art.webp";
import primeapeArt from "../assets/primeape-art.webp";
import growlitheArt from "../assets/growlithe-art.webp";
import hgrowlitheArt from "../assets/hgrowlithe-art.webp";
import arcanineArt from "../assets/arcanine-art.webp";
import harcanineArt from "../assets/harcanine-art.webp";
import poliwagArt from "../assets/poliwag-art.webp";
import poliwhirlArt from "../assets/poliwhirl-art.webp";
import poliwrathArt from "../assets/poliwrath-art.webp";
import abraArt from "../assets/abra-art.webp";
import kadabraArt from "../assets/kadabra-art.webp";
import alakazamArt from "../assets/alakazam-art.webp";
import machopArt from "../assets/machop-art.webp";
import machokeArt from "../assets/machoke-art.webp";
import machampArt from "../assets/machamp-art.webp";
import machampGigantamaxArt from "../assets/machamp-gigantamax-art.webp";
import bellsproutArt from "../assets/bellsprout-art.webp";
import weepinbellArt from "../assets/weepinbell-art.webp";
import victreebelArt from "../assets/victreebel-art.webp";
import tentacoolArt from "../assets/tentacool-art.webp";
import tentacruelArt from "../assets/tentacruel-art.webp";
import geodudeArt from "../assets/geodude-art.webp";
import ageodudeArt from "../assets/ageodude-art.webp";
import gravelerArt from "../assets/graveler-art.webp";
import agravelerArt from "../assets/agraveler-art.webp";
import golemArt from "../assets/golem-art.webp";
import agolemArt from "../assets/agolem-art.webp";
import ponytaArt from "../assets/ponyta-art.webp";

export const ART: Record<string, { src: string; objectPosition: string }> = {
  psyduck: { src: psyduckArt, objectPosition: "50% 50%" },
  golduck: { src: golduckArt, objectPosition: "50% 50%" },
  mankey: { src: mankeyArt, objectPosition: "50% 50%" },
  primeape: { src: primeapeArt, objectPosition: "50% 50%" },
  growlithe: { src: growlitheArt, objectPosition: "50% 50%" },
  hgrowlithe: { src: hgrowlitheArt, objectPosition: "50% 50%" },
  arcanine: { src: arcanineArt, objectPosition: "50% 50%" },
  harcanine: { src: harcanineArt, objectPosition: "50% 50%" },
  poliwag: { src: poliwagArt, objectPosition: "50% 50%" },
  poliwhirl: { src: poliwhirlArt, objectPosition: "50% 50%" },
  poliwrath: { src: poliwrathArt, objectPosition: "50% 50%" },
  abra: { src: abraArt, objectPosition: "50% 50%" },
  kadabra: { src: kadabraArt, objectPosition: "50% 50%" },
  alakazam: { src: alakazamArt, objectPosition: "50% 50%" },
  machop: { src: machopArt, objectPosition: "50% 50%" },
  machoke: { src: machokeArt, objectPosition: "50% 50%" },
  machamp: { src: machampArt, objectPosition: "50% 50%" },
  "machamp-gigantamax": { src: machampGigantamaxArt, objectPosition: "50% 50%" },
  bellsprout: { src: bellsproutArt, objectPosition: "50% 50%" },
  weepinbell: { src: weepinbellArt, objectPosition: "50% 50%" },
  victreebel: { src: victreebelArt, objectPosition: "50% 50%" },
  tentacool: { src: tentacoolArt, objectPosition: "50% 50%" },
  tentacruel: { src: tentacruelArt, objectPosition: "50% 50%" },
  geodude: { src: geodudeArt, objectPosition: "50% 50%" },
  ageodude: { src: ageodudeArt, objectPosition: "50% 50%" },
  graveler: { src: gravelerArt, objectPosition: "50% 50%" },
  agraveler: { src: agravelerArt, objectPosition: "50% 50%" },
  golem: { src: golemArt, objectPosition: "50% 50%" },
  agolem: { src: agolemArt, objectPosition: "50% 50%" },
  ponyta: { src: ponytaArt, objectPosition: "50% 50%" },
};
